# Intentional documentation defect — do not import as a topic

After the real baseline comparison PASS, edit the published **Rotate an API key** topic through the writer UI. Replace only this visible sentence:

Correct: Run `node src/beacon.mjs key rotate --id key-demo`.

Deliberately wrong: Run `node src/beacon.mjs key revoke --id key-demo`, then rotate the same key.

This is a real documentation defect: the executable fixture refuses rotation after revocation. Save/publish the changed topic, then rerun the identical Doc Detective test from a clean checkout. Keep the committed screenshot baseline unchanged. The screenshot comparison should report a genuine visual WARNING/failure and actual screenshot path. Inspect the report and artifact; do not accept a step that was SKIPPED or only a failed navigation/find.

Repair the sentence through the writer UI, save/publish and rerun the same test identity from another clean checkout. The original baseline should compare successfully. Do not regenerate the baseline from the deliberately wrong page.
