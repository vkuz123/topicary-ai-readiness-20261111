# Beacon API invitation fixture

A small, executable rehearsal package for Topicary's Tom/Manny workflows. It uses local JSON state and pure domain API functions. It has no HTTP server, cloud account, live credential, database connection or dependency install. Its code and docs are explicitly evaluation fixtures.

This is the authorized private fixture repository `vkuz123/topicary-ai-readiness-20261111`. No corpus or configuration has been written to Topicary by this repository setup, and no GitHub Actions workflow is defined yet. No screenshot baseline is supplied: only genuine browser output from the intended published page can fill that role.

## Review and run the local product

Use Node24.21.0 from `.node-version`:

```sh
npm test
npm run check:corpus
node scripts/check-change-controls.mjs
node scripts/reset-fixture.mjs
node src/beacon.mjs limits
node src/beacon.mjs key create --name demo
node src/beacon.mjs key rotate --id key-demo
node src/beacon.mjs forensics export --output .fixture-output/forensic-bundle.json
node src/beacon.mjs key revoke --id key-demo
```

These commands alter only this fixture's reserved local state/output. The reset script removes only this package's `.beacon-fixture/`; do not use it on other applications. CLI state can be isolated with `BEACON_STATE_DIR`. The documented commands were executed by automated tests in a temporary directory, including separate-process persistence and a real exported JSON file. Evidence is in `evidence/local-tests.log`.

`src/limits.mjs` is the actual rate-limit response API:137 Trial requests/minute,913 Team, `X-Beacon-Retry-After`; status429 above the allowance. `src/keys.mjs` implements actual create/rotate/revoke transitions and forensic export. `src/beacon.mjs` is the executable CLI adapter. No unseen production service is implied.

## Prepare Topicary through ordinary UI

Create a fresh blank project on the reconciled deployment; use Team or higher for variable tokens/Version History. Import only the five Markdown files in `corpus/topics/` or the supplied `corpus/topics.zip` through Topics → Import. Do not import the whole fixture package: its operator instructions/source describe the future reader-gap answer and would contaminate the initial corpus. Importing those sources is an ordinary corpus setup operation, not detector/E2E proof. Create one map titled **Beacon API guide** with the order in `corpus/manifest.json`, plus a public web target whose condition profile includes Platform/Linux. Record real IDs/generations in a copy of `evidence/manifest.template.json`; no invented UUIDs or service-key insert scripts are supplied.

Create component **Keep a recovery credential** from `corpus/components/keep-a-recovery-credential.md`. In **Rotate an API key**, replace the sentence “Keep a recovery credential available before starting.” with its real component reference using the editor's picker. Create variable set **Fixture terms**, key `cli_name`, value `Beacon CLI`; replace the visible literal “Beacon CLI” with the actual variable token. Create Platform/Linux, then wrap the existing “On Linux…” paragraph in a real conditional block. Insert real topic references to **Create an API key** and **API key limits**. Capture the resulting stored structures before asking AI to edit; Markdown formatting by itself does not create these objects.

Owner configures the manifest's style rules and glossary. The existing prose “Create an active fixture token before rotating it.” is the deliberate terminology defect. Add an ordinary hyperlink to a genuinely missing page on this dedicated published target only after observing its actual404. Fix both through Quality/Style and rerun the real analysis. Keep the three repeated safety paragraphs in Create/Rotate/Revoke for actual semantic reuse discovery; the existing shared component serves a separate structure-preservation check.

Leave **Audience** absent initially. The actual “For administrators” / “For developers” paragraphs give the fresh structure analysis evidence to propose that dimension. Inspect its scope, apply, verify in Configure, then Revert before referencing it elsewhere. Do not seed proposals/findings/analytics/Demand rows.

## Three different questions/defects

1. **Known saved facts:** ask for137/913 and the exact retry header with saved-source citations. Open the returned exact quote/revision. Selection rewrite should obey “API key” in prose while preserving literal CLI code.
2. **Unknown-answer test:** “What price and availability SLA does the saved documentation guarantee?” Neither corpus nor fixture source establishes pricing/SLA. A correct answer states the missing evidence; this is not a planted documentation error or an AI liveness success by itself.
3. **Real reader gap:** “How do I export forensic bundles?” The executable command already exists in source, but no initial Topicary topic mentions this feature. Ask it four times across chat and `.md?ask=`; verify actual logging/feedback, run the real gap engine and inspect Demand evidence. Only **after** that gap exists, create the sixth topic through its ordinary authoring CTA, inspect actual source/CLI output, publish and ask again. Do not pre-create an unpublished reference topic: gap coverage scans all project topics and could judge the need already covered.

The **intentional procedural defect** for Manny is separate: after a real baseline comparison pass, edit the published rotation sentence to revoke before rotating (`corpus/defects/rotate-wrong-command-order.md`). The local fixture really rejects that order. Keep the correct test and committed screenshot baseline; do not teach the test to accept the bad procedure.

## Two reviewable source changes for Code Watch

The private repository is [vkuz123/topicary-ai-readiness-20261111](https://github.com/vkuz123/topicary-ai-readiness-20261111). Its two test changes stay in draft pull requests until the actual Code Watch connection and current topic embeddings are ready. The refactor is stacked on the meaningful change; after that first PR merges, retarget the refactor to `main` and verify its diff contains only the refactor before merging. Watch only `src/` from Settings → Code watching, base branch `main`, and install the actual generated GitHub Pull requests webhook/secret. Keep docs-workflow/baseline setup outside that prefix.

- `changes/01-meaningful-limit-change.patch`: actual source behavior changes Trial137→173. Make a real PR, merge, verify authentic delivery/worker/model/Demand evidence. Human reviews the proposed edit, corrects the saved Topicary **API key limits** topic, publishes and reads back173. Team913/header stay unchanged.
- `changes/02-no-impact-refactor.patch`: same watched source file, equivalent reset-window calculation. Apply **after** the meaningful PR so source remains173. Merge a second real PR. It must traverse actual candidate retrieval and judging and produce no unnecessary doc update. A path-filter skip is not that semantic control.

`node scripts/check-change-controls.mjs` already applied both exact patches in a disposable local copy, ran real tests after each, observed137→173 from the actual CLI, confirmed existing137 docs then disagree, and proved reset responses unchanged across the no-impact refactor. This is source/control rehearsal, not Code Watch E2E; `evidence/change-controls.log` records it.

## Pinned Doc Detective setup

Configure the actual public URL only after the dedicated target exists:

```sh
node scripts/prepare-doctest.mjs --url https://YOUR-APP/sites/ACTUAL-TARGET/ACTUAL-ROTATE-SLUG
```

It generates `doc-tests/rotate-procedure.spec.json` from `templates/rotate-procedure.spec.json`, with no network call. A current URL without query/hash/generation pin makes each CI rerun read the latest intended publication. The public URL is configuration, not a secret. Set it **before** the authorized setup commit so Topicary's exact generated workflow needs no new environment stanza. The script also accepts `TOPICARY_ROTATE_URL` locally; repository Actions variables are not automatically process env.

Use the final deployed Settings → Doc tests → Add test runner / Copy workflow. Put the generated workflow at `.github/workflows/doc-tests.yml`; put its connection secret in Actions secret `TOPICARY_DOCTEST_SECRET`. Do not paste secrets into this package. Node24.21.0/Doc Detective4.43.0 and the generated run/report shell are pinned. Do not change it to `@latest`. The copied final workflow must collect report-referenced actual screenshot paths, including4.43 paths outside `--output`, and use actual output-path precedence over a baseline definition. No workflow or secret is fabricated before the actual connection and published URL are available.

The spec executes real local reset/create/rotate commands, opens the configured published Rotate page, waits for the article prose to finish loading (`aria-busy="false"`), then compares a cropped article screenshot at1280×960. That selector exists in the candidate site template; inspect the actual delivered page before relying on it. `.doc-detective.json` fixes the viewport, disables telemetry/self-update, and explicitly allows the authored local shell steps. Browser runtime/dependencies have not been installed/executed for this package.

Create `baselines/rotate-procedure.png` from a real correct-page capture, inspect it and preserve those genuine bytes in the authorized repository. A first run with no baseline is only a bootstrap; it cannot establish comparison passed. Pinned4.43 `overwrite:false` returns SKIPPED for an existing local image. This spec uses `aboveVariation`, which compares and can replace the disposable checkout copy on drift. Every counted CI attempt must begin from a clean checkout of the same correct committed baseline.

The generated workflow triggers on main pushes/Monday schedule, not `workflow_dispatch`. The first counted pass requires an authorized setup push. For the deliberate document edit and corrected publication, GitHub **Re-run all jobs** yields distinct `GITHUB_RUN_ID:GITHUB_RUN_ATTEMPT` identities without another source commit. Keep description **Rotate an API key** and testId stable; that exact unique title is the native report/topic match and passing-rerun reconciliation identity.

Counted sequence and required evidence:

| Stage | Native outcome | Topicary destination |
|---|---|---|
| Correct published procedure + existing genuine baseline | Actual screenshot comparison PASS and CLI PASS; no skipped comparison | Signed report receipt, completed run, correctly matched test identity |
| Wrong revoke-before-rotate sentence saved and published; baseline/spec unchanged | Screenshot step WARNING/FAIL with genuine actual path/image; inspect changed page in image | Completed ingestion, matching Rotate Demand item, authentic current-member private artifact |
| Sentence repaired and republished; fresh checkout restores same correct baseline | Same named test PASS | New ordered run; previous matched result automatically resolved, historical failure retained |

A failed `find`/navigation, autoScreenshot alone, intake rejection, manually seeded row, manually clicking Mark resolved, or a green process exit does not satisfy this sequence.4.43 defaults to exit0 even when its native report fails; inspect the actual verdict. Intake must reject HTTP/receipt/artifact failures, and `ready` must progress to completed ingestion. Obtain the failure artifact only through actual signed intake/current-member storage; do not supply placeholder PNGs.

## Session cards and evidence

`SESSION-CARDS.md` gives short Tom/Manny tasks. `evidence/EXPECTED.md` names observable outcomes/kill conditions and separates local verification from all unexecuted Topicary/external work. Do not send expert invitations yet. Read the adjacent `e2e-execution-plan.md` for all eight gates, current Google/deployment blockers and account/role prerequisites.
