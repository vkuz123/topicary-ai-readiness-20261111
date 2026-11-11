import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { PLAN_LIMITS, RETRY_HEADER, secondsUntilReset, rateLimitResponse } from "../src/limits.mjs";
import { emptyState, createKey, rotateKey, revokeKey, forensicBundle } from "../src/keys.mjs";

test("limits enforce the exported actual plan values and retry header", () => {
  for (const plan of ["trial", "team"]) {
    assert.equal(rateLimitResponse(plan, PLAN_LIMITS[plan] - 1, 123).status, 200);
    assert.deepEqual(rateLimitResponse(plan, PLAN_LIMITS[plan], 123), { status: 429, limit: PLAN_LIMITS[plan], headers: { [RETRY_HEADER]: "57" } });
  }
});
test("reset boundary remains behaviorally stable across the no-impact refactor", () => {
  for (const [input, expected] of [[0, 60], [1, 59], [59, 1], [60, 60], [123, 57], [3601, 59]]) assert.equal(secondsUntilReset(input), expected);
  for (const input of [-1, 1.5, NaN]) assert.throws(() => secondsUntilReset(input));
});
test("fixture key operations have real state transitions and bounded forensic evidence", () => {
  const state = emptyState();
  assert.equal(createKey(state, "demo").generation, 1);
  assert.equal(rotateKey(state, "key-demo").generation, 2);
  assert.equal(revokeKey(state, "key-demo").revoked, true);
  assert.throws(() => rotateKey(state, "key-demo"));
  assert.deepEqual(forensicBundle(state).events.map(event => event.action), ["create", "rotate", "revoke"]);
});
test("documented CLI survives separate processes and exports an actual JSON artifact", () => {
  const dir = mkdtempSync(join(tmpdir(), "beacon-procedure-"));
  try {
    const env = { ...process.env, BEACON_STATE_DIR: join(dir, "state") };
    const cli = (...args) => execFileSync(process.execPath, ["src/beacon.mjs", ...args], { cwd: new URL("..", import.meta.url), env, encoding: "utf8" }).trim();
    assert.equal(cli("key", "create", "--name", "demo"), "created API key key-demo (generation 1)");
    assert.equal(cli("key", "rotate", "--id", "key-demo"), "rotated API key key-demo (generation 2)");
    cli("forensics", "export", "--output", join(dir, "bundle.json"));
    assert.deepEqual(JSON.parse(readFileSync(join(dir, "bundle.json"), "utf8")).events.map(event => event.action), ["create", "rotate"]);
    assert.equal(cli("key", "revoke", "--id", "key-demo"), "revoked API key key-demo");
    assert.equal(spawnSync(process.execPath, ["src/beacon.mjs", "key", "rotate", "--id", "key-demo"], { env }).status, 1);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
