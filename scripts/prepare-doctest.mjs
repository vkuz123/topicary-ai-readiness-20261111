/** Configure the public URL before committing; no model/browser/network operations. */
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const args = process.argv.slice(2), index = args.indexOf("--url");
const raw = index >= 0 ? args[index + 1] : process.env.TOPICARY_ROTATE_URL;
if (!raw) { console.error("Use --url <actual-published-rotate-topic-url> or TOPICARY_ROTATE_URL."); process.exit(1); }
let url;
try { url = new URL(raw); } catch { console.error("Provide a valid published topic URL."); process.exit(1); }
if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.search || url.hash) { console.error("Use a credential-free current-page URL without a generation pin, query or hash."); process.exit(1); }
const template = JSON.parse(readFileSync(new URL("../templates/rotate-procedure.spec.json", import.meta.url), "utf8"));
template.tests[0].steps.find(step => step.goTo).goTo = url.href;
const directory = fileURLToPath(new URL("../doc-tests", import.meta.url)); mkdirSync(directory, { recursive: true });
writeFileSync(new URL("../doc-tests/rotate-procedure.spec.json", import.meta.url), JSON.stringify(template, null, 2) + "\n");
console.log("Prepared Doc Detective specification for " + url.href + ". No request was sent.");
