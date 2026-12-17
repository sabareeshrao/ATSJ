import re
import sys
from datetime import datetime
from pathlib import Path

mode, source = sys.argv[1:]
lines = Path(source).read_text().splitlines()
if mode == "empty":
    assert lines == ["totalIssues=0", "selected=0"]
    print("No issue selected; no transition created")
else:
    assert mode == "walkthrough"
    assert lines[:4] == ["totalIssues=3", "selected=1",
                        "scope=REVIEW-46 line=4 category=PATH_REVIEW originalStatus=REJECTED",
                        "initialState=OPEN"]
    edges = {("OPEN", "BEGIN_REVIEW"): "IN_REVIEW",
             ("IN_REVIEW", "DEFER"): "DEFERRED",
             ("DEFERRED", "RESUME"): "IN_REVIEW",
             ("IN_REVIEW", "COMPLETE_REVIEW"): "REVIEWED"}
    expected_metadata = [
        ("reviewer01", "2026-12-17T09:00:00Z", "Inspect reported issue"),
        ("reviewer01", "2026-12-17T09:15:00Z", "Await additional context"),
        ("reviewer02", "2026-12-17T10:00:00Z", "Review additional context"),
        ("reviewer02", "2026-12-17T10:30:00Z", "Document review disposition"),
    ]
    state, previous = "OPEN", None
    observed = []
    for i, line in enumerate(lines[4:8], 1):
        m = re.fullmatch(r"event=(\d+) from=(\w+) action=(\w+) to=(\w+) actor=([\w.-]+) at=(\S+) reason=(.+)", line)
        assert m and int(m[1]) == i and m[2] == state
        assert edges[(state, m[3])] == m[4]
        assert (m[5], m[6], m[7]) == expected_metadata[i-1]
        timestamp = datetime.fromisoformat(m[6].replace("Z", "+00:00"))
        assert previous is None or previous <= timestamp
        previous, state = timestamp, m[4]
        observed.append(state)
    assert observed == ["IN_REVIEW", "DEFERRED", "IN_REVIEW", "REVIEWED"]
    assert lines[8:] == ["priorState=OPEN", "priorHistory=0", "finalState=REVIEWED",
                        "finalHistory=4", "originalStatus=REJECTED", "repairPerformed=false"]
    print("Independent state trace=OPEN -> " + " -> ".join(observed))
    print("Four timestamped decisions; prior state OPEN; original validation still REJECTED")
print("PASS independent lifecycle trace and immutable snapshot verification")
