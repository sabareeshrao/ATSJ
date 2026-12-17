"""Independently cross-check the exact CLI batch outcome sequence and totals."""
import collections
import pathlib
import re
import sys

kind, filename = sys.argv[1:]
expected = {
    "mixed": ["MATCH", "INVALID_RECEIPT", "MISMATCH", "RECEIPT_IO_ERROR",
              "ARTIFACT_IO_ERROR", "INVALID_ARTIFACT", "MATCH"],
    "valid": ["MATCH", "MATCH"],
    "empty": [],
}[kind]
statuses = ["MATCH", "MISMATCH", "INVALID_RECEIPT", "RECEIPT_IO_ERROR", "INVALID_ARTIFACT", "ARTIFACT_IO_ERROR"]
lines = pathlib.Path(filename).read_text(encoding="utf-8").splitlines()
actual = []
for line in lines[:len(expected)]:
    item = re.fullmatch(r"item=(\d+) status=([A-Z_]+) (.+)", line)
    assert item and int(item[1]) == len(actual) + 1, line
    actual.append(item[2])
    detail = item[3]
    if item[2] == "MATCH":
        assert detail == "filenameMatch=true sizeMatch=true digestMatch=true"
    elif item[2] == "MISMATCH":
        assert detail == "filenameMatch=true sizeMatch=true digestMatch=false"
    else:
        assert detail.startswith("diagnostic=")
assert actual == expected, actual
counts = collections.Counter(actual)
summary = [f"{status}={counts[status]}" for status in statuses] + [
    f"total={len(actual)}", f"allMatched={str(all(s == 'MATCH' for s in actual)).lower()}"]
assert lines[len(actual):] == summary, lines
print("Outcome order=" + ",".join(actual))
print("Verified counts=" + ", ".join(f"{status}:{counts[status]}" for status in statuses))
print("PASS independent batch order and summary verification")
