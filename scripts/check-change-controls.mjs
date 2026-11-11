/** Rehearse both real source patches in a disposable copy; no Git commit/push/server. */
import assert from "node:assert/strict";
import { mkdtempSync, cpSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
const source = fileURLToPath(new URL("..", import.meta.url));
const directory = mkdtempSync(join(tmpdir(), "beacon-codewatch-controls-"));
const copy = join(directory, "fixture");
try {
  cpSync(source, copy, { recursive: true, filter: file => !/[\\/](node_modules|\.beacon-fixture|\.fixture-output|\.topicary-doc-tests)([\\/]|$)/.test(file) });
  const limits = () => JSON.parse(execFileSync(process.execPath, ["src/beacon.mjs", "limits"], { cwd: copy, encoding: "utf8" }));
  const checkTests = () => execFileSync(process.execPath, ["--test", "test/beacon.test.mjs"], { cwd: copy, encoding: "utf8" });
  assert.equal(limits().requestsPerMinute.trial, 137); checkTests();
  console.log("Baseline actual CLI: " + JSON.stringify(limits()));
  execFileSync("git", ["apply", "changes/01-meaningful-limit-change.patch"], { cwd: copy });
  assert.equal(limits().requestsPerMinute.trial, 173); checkTests();
  const docMismatch = spawnSync(process.execPath, ["scripts/check-corpus.mjs"], { cwd: copy, encoding: "utf8" });
  assert.equal(docMismatch.status, 1); // The writer must repair137→173; no AI result is claimed.
  console.log("Meaningful change actual CLI: " + JSON.stringify(limits()) + "; existing137 docs now disagree (check failed as expected).");
  const before = await import(pathToFileURL(join(copy, "src/limits.mjs")).href + "?before-refactor");
  const inputs = [0, 1, 59, 60, 123, 3601], responses = inputs.map(value => before.rateLimitResponse("trial", 173, value));
  execFileSync("git", ["apply", "changes/02-no-impact-refactor.patch"], { cwd: copy });
  const after = await import(pathToFileURL(join(copy, "src/limits.mjs")).href + "?after-refactor");
  assert.deepEqual(inputs.map(value => after.rateLimitResponse("trial", 173, value)), responses); checkTests();
  console.log("No-impact refactor preserved actual rate-limit responses for " + inputs.join(", ") + "; CLI remains " + JSON.stringify(limits()) + ".");
} finally { rmSync(directory, { recursive: true, force: true }); }
