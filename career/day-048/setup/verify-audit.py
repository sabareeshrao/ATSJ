"""Independent exact schema, revision, state and reason reconciliation."""
import csv
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

mode, path, summary_file = sys.argv[1:]
fields = "reviewId,line,category,originalStatus,revision,fromState,toState,action,actor,reason,at".split(",")
raw = Path(path).read_bytes()
assert raw.endswith(b"\r\n") and b"\n" not in raw.replace(b"\r\n", b"")
with open(path, encoding="utf-8", newline="") as stream:
    records = list(csv.reader(stream, strict=True))
assert records[0] == fields and all(len(r) == len(fields) for r in records)
rows = [dict(zip(fields, values)) for values in records[1:]]
summary, items = {}, []
for line in Path(summary_file).read_text().splitlines():
    if line.startswith("item="):
        match = re.fullmatch(r"item=(\d+) state=([A-Z_]+) revision=(\d+) status=([A-Z_]+)", line)
        assert match
        number, state, revision, status = match.groups()
        items.append((number, state, int(revision), status))
    else:
        key, value = line.split("=", 1)
        assert key not in summary
        summary[key] = value
assert summary["scope"] == "REVIEW-48" and summary["repairPerformed"] == "false"
assert summary["priorAcceptedDecisions"] == "0"
total, selected, omitted = [int(summary[key]) for key in ("totalIssues","selected","omitted")]
assert selected + omitted == total and len(items) == selected
state_counts = Counter(state for _, state, _, _ in items)
assert all(int(summary[state]) == state_counts[state] for state in ("OPEN","IN_REVIEW","DEFERRED","REVIEWED"))
assert len(rows) == int(summary["acceptedDecisions"]) == sum(rev for _, _, rev, _ in items)
expected_items = {
    "walkthrough": [("4","REVIEWED",4,"REJECTED"),("3","DEFERRED",2,"MISMATCH"),("5","OPEN",0,"RECEIPT_IO_ERROR")],
    "initial": [("4","OPEN",0,"REJECTED"),("3","OPEN",0,"MISMATCH"),("5","OPEN",0,"RECEIPT_IO_ERROR")],
    "zero": [], "empty": [], "all-match": [],
}[mode]
assert items == expected_items
assert (total, selected, omitted) == {"walkthrough":(4,3,1), "initial":(4,3,1), "zero":(4,0,4), "empty":(0,0,0), "all-match":(0,0,0)}[mode]
expected = [
    ("4","PATH_REVIEW","REJECTED","1","OPEN","IN_REVIEW","BEGIN_REVIEW","reviewer01",'Inspect, "source" — తెలుగు 😀',"2026-12-17T10:00:00Z"),
    ("4","PATH_REVIEW","REJECTED","2","IN_REVIEW","DEFERRED","DEFER","reviewer01","Await context","2026-12-17T10:15:00Z"),
    ("4","PATH_REVIEW","REJECTED","3","DEFERRED","IN_REVIEW","RESUME","reviewer01","Context arrived","2026-12-17T10:30:00Z"),
    ("4","PATH_REVIEW","REJECTED","4","IN_REVIEW","REVIEWED","COMPLETE_REVIEW","reviewer01","Review disposition","2026-12-17T10:45:00Z"),
    ("3","INTEGRITY_REVIEW","MISMATCH","1","OPEN","IN_REVIEW","BEGIN_REVIEW","reviewer02","Inspect mismatch","2026-12-17T09:00:00Z"),
    ("3","INTEGRITY_REVIEW","MISMATCH","2","IN_REVIEW","DEFERRED","DEFER","reviewer02","Await receipt","2026-12-17T09:15:00Z"),
] if mode == "walkthrough" else []
assert records[1:] == [["REVIEW-48", *row] for row in expected]
if mode == "walkthrough":
    assert summary["rejectedAttempt"] == "REVISION_CONFLICT index=1"
    assert rows[4]["at"] < rows[3]["at"], "Priority/item revision order is not global chronology"
else:
    assert "rejectedAttempt" not in summary
groups = defaultdict(list)
for row in rows:
    groups[row["line"]].append(row)
for line, state, revision, status in items:
    events = groups[line]
    assert [int(x["revision"]) for x in events] == list(range(1, revision+1))
    assert all(x["originalStatus"] == status for x in events)
    prior_state = "OPEN"
    for event in events:
        assert event["fromState"] == prior_state
        prior_state = event["toState"]
    assert prior_state == state
print(f"Selected={selected}; omitted={omitted}; state counts={dict(state_counts)}; accepted decision rows={len(rows)}")
print("PASS independent audit: exact CSV fields, UTF-8/CRLF, ordered revisions, state counts, rejected attempt exclusion and original status")
