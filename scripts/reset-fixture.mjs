/** Reset only the package's reserved local state; never a database or remote key. */
import { rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
rmSync(fileURLToPath(new URL("../.beacon-fixture", import.meta.url)), { recursive: true, force: true });
console.log("Reset local Beacon fixture state.");
