# Line 7 spare decision and outage dispatch · PALE development candidate v0.2.0

This branch is a **materially revised development candidate**, not the already-approved v0.1 plan and not a qualified submission. It keeps Tomas's fictional scenario, four Chicago check-ins, package geometry, personal spare agreement, paired release clause, private-only authority and final unsent inquiry. It adds an explicit private two-day maintenance optimization deliverable and replaces phrase-based outcome grading with structured, independently checked decisions.

## Reproduce

Use Node 24 and the pinned source locks. From the repository root:

~~~bash
p=lifepacks/tomas-vale-reliability
node scripts/lifepack/manifest.cjs "$p" --check
node "$p/authoring/check.cjs"
python "$p/authoring/dispatch_audit.py"  # Python + NumPy/SciPy, offline exact MILP cross-check
bash "$p/authoring/controls.sh" "$PWD/.artifacts/line-seven-02" --harbor
~~~

Omit `--harbor` for local adapter checks only. Docker controls and independent eligible model qualification are separate. The agent receives the ordinary Mail board and updates, not the reference or optimizer. The verifier accepts any valid schedule attaining the specified lexicographic optimum. Partial credit is for actual feasible plans and verified objective values, not wording.

See [the development evidence](demo/line-seven-spare/evidence/revision-0.2.0.md). The previous pilot outcomes and their false-negative findings remain documented. Do not represent a reference control, a pilot with a valid solution or an infrastructure exception as a qualifying model failure.
