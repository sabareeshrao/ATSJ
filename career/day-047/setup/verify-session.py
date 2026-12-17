"""Independent oracle for the documented mixed and empty fixtures."""
import re
import sys
from pathlib import Path

scenario, path = sys.argv[1:]
lines = Path(path).read_text().splitlines()
assert lines[-1] == "repairPerformed=false"
expected_header = (
    "scope=REVIEW-47 total=0 selected=0 omitted=0" if scenario == "all-match"
    else "scope=REVIEW-47 total=3 selected=0 omitted=3" if scenario == "zero"
    else "scope=REVIEW-47 total=3 selected=2 omitted=1"
)
assert lines[0] == expected_header, lines
groups = {name: [] for name in ("before", "after", "original")}
results = []
for line in lines[1:-1]:
    match = re.fullmatch(r"(before|after|original) line=(\d+) state=([A-Z_]+) revision=(\d+) status=([A-Z_]+)", line)
    if match:
        label, number, state, rev, status = match.groups()
        groups[label].append((int(number), state, int(rev), status))
    else:
        assert line.startswith("result="), line
        results.append(line)
prior = [] if scenario in ("all-match", "zero") else [
    (4, "OPEN", 0, "REJECTED"),
    (3, "IN_REVIEW", 1, "MISMATCH") if scenario == "backdated" else (3, "OPEN", 0, "MISMATCH"),
]
assert groups["before"] == groups["original"] == prior, groups
errors = {
    "illegal": (3, "INVALID_TRANSITION"),
    "conflict": (3, "REVISION_CONFLICT"),
    "duplicate": (4, "DUPLICATE_KEY"),
    "foreign": (3, "FOREIGN_SCOPE"),
    "unknown": (2, "UNKNOWN_KEY"),
    "backdated": (3, "BACKDATED_DECISION"),
}
if scenario in errors:
    number, reason = errors[scenario]
    assert results == [f"result=REJECTED index=1 line={number} reason={reason}"], results
    assert not groups["after"], groups
elif scenario == "success":
    assert results == ["result=APPLIED count=2"], results
    assert groups["after"] == [(4, "IN_REVIEW", 1, "REJECTED"), (3, "IN_REVIEW", 1, "MISMATCH")], groups
else:
    assert scenario in ("all-match", "zero", "noop")
    assert results == ["result=APPLIED count=0"], results
    assert groups["after"] == prior, groups
print(f"PASS independent {scenario}: selected scope/order/counts, typed batch result, unchanged original snapshots and validation status")
