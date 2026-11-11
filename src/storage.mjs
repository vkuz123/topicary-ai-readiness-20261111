import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { emptyState } from "./keys.mjs";
export function stateDirectory() { return resolve(process.env.BEACON_STATE_DIR || ".beacon-fixture"); }
export function readState() {
  const file = join(stateDirectory(), "state.json");
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : emptyState();
}
export function saveState(state) {
  mkdirSync(stateDirectory(), { recursive: true });
  writeFileSync(join(stateDirectory(), "state.json"), JSON.stringify(state, null, 2) + "\n");
}
