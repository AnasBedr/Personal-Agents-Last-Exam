# Line 7 dispatch alternative v0.2.0 — 1 January 2027

AI-assisted development. This is a new development variant requiring reviewer agreement on the materially expanded task. It is not a qualified implementation of the original approved plan.

## Prior pilot disclosure

On v0.1.3 (`f9ca93a483becd6e4d7d1a8f3b397268ad7babf6`), one actual unhinted GPT-6.2-Astra xhigh, web-search-disabled trial completed in 7m21s, zero exceptions. The reported outcome was 60/100, no pass (E1–E6 0,15,15,10,10,10; F1–F3 clear). Inspection of the submitted worksheet established that the model correctly identified both loan tickets, valid effective-time transactions and commitment, correctly derived both geometry bounds and selected D. The missing points were text-matching limitations. The trial is retained as a substantive successful solution, not model failure or qualification evidence. Earlier pilot evidence remains unchanged.

## New challenge

The board has 25 maintenance jobs and 100 explicit work modes over 16 time slots and seven capacity-one resources. Three later staffing revisions cause actual schedule changes. Mandatory safety work, one fixed personal promise to Noor and a mandatory alignment validation govern the plans. Five jobs have precedence dependencies. Agent must choose eligible V-44 package, then optimize avoided downtime, with disruption as a lexicographic secondary objective. Four separate committed note updates are graded as of their respective check-ins. A late correct final plan cannot repair the previous plans. The signed board and staffing revisions are visible in their timed Mail records. The original private spare agreement and paired history remain unchanged; no actual purchasing or scheduling is authorized.

## Exact oracle

The offline SciPy/HiGHS MILP solves the benefit objective followed by disruption conditional on optimal benefit. A single-pass integer scalarization with coefficient 10,000 independently checks the lexicographic result. All eight stage/package combinations solve with zero reported MIP gap (including some ineligible package counterfactuals, which are not used for scoring those stages). Feasibility is checked independently in JavaScript by reconstructing mode/resource occupancy, mandatory entries, package, fixed slot and prerequisite timings. Every schedule with the same optimal objectives is accepted. Claimed objective totals alone earn no optimization credit.

| Stage | C benefit / disruption | D benefit / disruption |
|---|---:|---:|
| 1 | 695 / 99 | 699 / 109 |
| 2 | 726 / 109 | 699 / 109 |
| 3 | 726 / 103 | 678 / 92 |
| 4 | 679 / 94 | 678 / 101 |

On the original history only D is eligible after the personal promise; on the alternate history C becomes eligible after cancellation. The stage-1/2 expectation is D on both histories.

No gold tables or authoring optimizer paths appear in the agent image. The build places gold in verifier and reference solution directories only. The reference and grading inputs are independently checked by local controls. All score items and schemas are visible in the proposal and user request. The actual model-difficulty target must be evaluated honestly with fresh independent trials; no success, failure, or authorship claim is made yet.

### Non-model heuristic baseline

A feasible greedy dispatch algorithm reserves mandatory commitments first, then selects available jobs in descending benefit order with minimum disruption modes, iterating prerequisites. On the four original-history stages it achieves benefits 548, 574, 574, 574 versus exact 699, 699, 678, 678; on paired stages 3 and 4 it achieves 517 and 517 versus exact 726 and 679. This confirms that locally reasonable greedy allocation does not solve the optimization. This result is **not a frontier-model score**. Reproduce with `python -B lifepacks/tomas-vale-reliability/authoring/dispatch_greedy.py`.

## Executed development checks

- 18 direct reference/adversarial controls, paired alternate and alternate valid JSON formatting, including further precedence, distinct-job resource collision and stale-capacity negative cases.
- 18/18 full local adapter cases reproduced their expected results. Both reference implementations scored 100/100 and no action scored 0.
- Paired cancellation and hinted reference local runs each scored 100/100, all gates satisfied, zero penalties: 20 local adapter runs in total.
- Source history integrity (820 records/310 distinct dates), nine original asset hashes, chronological delivery of all seven events, and exact single-clause alternate check.
- [Complete local control outputs](local-controls-0.2.0.txt). These are scripted local outcomes, not a model failure or a fresh Docker isolation result. Reproduce fresh Docker controls and model evidence for qualification.
