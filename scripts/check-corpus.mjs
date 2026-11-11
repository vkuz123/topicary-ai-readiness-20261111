import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { PLAN_LIMITS, RETRY_HEADER } from "../src/limits.mjs";
const directory = new URL("../corpus/topics/", import.meta.url);
const docs = readdirSync(directory).filter(name => name.endsWith(".md")).sort().map(name => ({ name, text: readFileSync(new URL(name, directory), "utf8") }));
assert.equal(docs.length, 5);
for (const doc of docs) { assert.ok(doc.text.length >= 300, doc.name + " too short for reuse eligibility"); assert.doesNotMatch(doc.text, /forensic|bundle/i, "Do not pre-publish the reader-gap answer"); }
assert.match(docs[0].text, new RegExp(String(PLAN_LIMITS.trial) + " requests per minute"));
assert.match(docs[0].text, new RegExp(String(PLAN_LIMITS.team) + " requests per minute"));
assert.ok(docs[0].text.includes(RETRY_HEADER));
const safety = "Before changing an API key, keep a recovery credential in a secure location. Confirm the key name and project before continuing. Use a disposable fixture key for these exercises; never paste a live secret into a terminal transcript or documentation example.";
for (const doc of docs.slice(1, 4)) assert.ok(doc.text.includes(safety), doc.name + " missing identical reuse paragraph");
console.log("Five initial topics match actual source facts; three reuse paragraphs and the deliberate missing reader feature are present as intended.");
