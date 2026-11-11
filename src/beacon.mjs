#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { describeLimits } from "./limits.mjs";
import { createKey, rotateKey, revokeKey, forensicBundle } from "./keys.mjs";
import { readState, saveState } from "./storage.mjs";
const [area, action, ...rest] = process.argv.slice(2);
const option = name => { const index = rest.indexOf(name); return index >= 0 ? rest[index + 1] : undefined; };
try {
  if (area === "limits" && !action) console.log(JSON.stringify(describeLimits(), null, 2));
  else if (area === "key" && action === "create") {
    const state = readState(), key = createKey(state, option("--name") || "demo"); saveState(state);
    console.log(`created API key ${key.id} (generation ${key.generation})`);
  } else if (area === "key" && action === "rotate") {
    const state = readState(), key = rotateKey(state, option("--id") || "key-demo"); saveState(state);
    console.log(`rotated API key ${key.id} (generation ${key.generation})`);
  } else if (area === "key" && action === "revoke") {
    const state = readState(), key = revokeKey(state, option("--id") || "key-demo"); saveState(state);
    console.log(`revoked API key ${key.id}`);
  } else if (area === "forensics" && action === "export") {
    const file = resolve(option("--output") || ".fixture-output/forensic-bundle.json");
    mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, JSON.stringify(forensicBundle(readState()), null, 2) + "\n");
    console.log(`exported forensic bundle: ${file}`);
  } else throw Error("Use: limits | key create --name demo | key rotate --id key-demo | key revoke --id key-demo | forensics export --output .fixture-output/forensic-bundle.json");
} catch (error) { console.error(error.message); process.exitCode = 1; }
