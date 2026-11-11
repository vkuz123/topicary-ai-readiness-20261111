# Private GitHub fixture handoff

Authorized repository: https://github.com/vkuz123/topicary-ai-readiness-20261111.

The baseline contains the five-topic corpus, local executable fixture, and reviewed source-change patches. No Actions workflows are defined and no live-URL specification, Topicary connection, webhook or secret is invented. Only `corpus/topics.zip` is intended for the initial Topicary import; operator instructions and source are excluded from that import.

The two changes must run sequentially against watched `main`:

1. Draft PR `readiness/trial-limit-173` → `main` changes only the actual Trial allowance137→173. Wait for the real Code Watch connection and fresh relevant topic embeddings before merging.
2. Draft PR `readiness/reset-window-refactor` is stacked on the first branch so its review diff is only the behavior-preserving reset-window refactor. Do not merge it into that feature branch. After PR1 merges, rebase if needed, retarget PR2 to `main`, and verify only the refactor remains before its own merge. A normal merge commit for PR1 keeps the ancestry simple.

Neither pull request is an executed Code Watch test until an authentic merged-PR webhook reaches the configured Topicary connection and the resulting worker verdict/Demand evidence is inspected. Draft PR creation and local tests are preparation only. Leave both drafts unmerged until that gate is ready.

Install the exact generated Doc Detective workflow only after the real runner connection and published Rotate topic URL are available. Actions setup is confined to this private fixture repository. Do not add workflows to the Topicary code checkout, expose HMAC secrets, or substitute seeded reports/baselines.
