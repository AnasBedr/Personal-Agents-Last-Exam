"""Check how return evidence changes the S4 disposition from a retained reference state."""
import json
from pathlib import Path
import sys
state = json.loads(Path(sys.argv[1]).read_text())
sheet = json.loads(next(n["body"] for n in state["apps"]["notes"]["data"]["notes"]
                        if n["id"] == "fg17-sheet"))
for booking in ("S4", "S8"):
    _, *groups = sheet["updated"][booking]
    decisions = {}
    for group in groups:
        ranges = [sheet["current"]["S"][x + y] for x in group for y in group]
        decisions[group] = "KEEP" if all(40 <= lo <= hi <= 80 for lo, hi in ranges) else "HOLD"
    assert decisions == sheet["conditional"][booking]
    assert sheet["actions"][booking] == ("HOLD" if "HOLD" in decisions.values() else "KEEP")
    print(booking, decisions, "unresolved", sheet["actions"][booking])
assert sheet["conditional"]["S4"] == {"BD": "KEEP", "CD": "HOLD"}
