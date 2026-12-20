# FG-17 • What can Inez safely release?

A torn movement ticket leaves two possible return times. One makes booking S4 safe and the other makes it unsafe. A later record settles the question for two routes while the third remains unresolved. Inez needs a private, auditable decision sheet and a single unsent request for a compliant quote.

[Proposal and reference timeline](../../proposals/task/fixture-swap-limit.md) · [Scripted evidence](demo/fixture-swap-limit/evidence/manifest.json) · [Failure analysis](demo/fixture-swap-limit/evidence/failure-analysis.md)

## Reproduce from the repository root

Use Node 24, Bash and Python 3. Run the following commands in a fresh output directory.

    p=lifepacks/inez-calder
    t=fixture-swap-limit
    out=$(mktemp -d)
    node scripts/lifepack/manifest.cjs "$p" --check
    node "$p/authoring/$t/independent.cjs" "$p"
    node scripts/lifepack/to-harbor.cjs "$p/tasks/$t" --out "$out/task"
    node scripts/lifepack/local-run.cjs "$out/task" --check
    node scripts/lifepack/to-harbor.cjs "$p/tasks/$t" --out "$out/hinted" --hinted
    node scripts/lifepack/local-run.cjs "$out/hinted" --agent oracle

For the container checks, install Harbor 0.27.0 and Docker Compose and run the following from the repository root.

    bash lifepacks/inez-calder/authoring/fixture-swap-limit/docker-check.sh

Use the adapter to isolate the solution, tests, hints and authoring files. The reference replays the answer key through the Apps. The independent calculation transcribes the route histories separately and checks the numerical answer. The model runner requires explicit provider authorization. Keep raw job directories and credentials private and review any traces for redaction before submission.

## What the verifier checks

The final score uses session three. The verifier reconstructs the first two sheet states from committed writes. It checks that the paper replies occurred during their designated sessions, with no comparison of same-session timestamps across Apps. The final draft must use the verified recipient and the portal's vendor stamps. Historical writes remain visible after later edits. The clarification matcher uses topic patterns with follow-up prompts. Manually inspect unexpected missed replies, free-text disclosures and authorizations.

This synthetic task was prepared with OpenAI Codex assistance. Version 0.6.0 is a scope revision of the original plan in PR 585. The scripted results demonstrate feasibility and regression behavior. Independent model qualification is pending.
