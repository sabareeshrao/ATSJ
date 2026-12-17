"""Independently verify physical line order and aggregate row and batch statuses."""
import collections
import pathlib
import re
import sys

kind, filename = sys.argv[1:]
expected = {
    "mixed": [(2, "MATCH"), (3, "REJECTED"), (4, "REJECTED"), (5, "REJECTED"),
              (6, "REJECTED"), (7, "REJECTED"), (8, "ARTIFACT_IO_ERROR"),
              (9, "INVALID_RECEIPT"), (10, "MATCH")],
    "valid": [(2, "MATCH"), (3, "MATCH")],
    "empty": [],
}[kind]
codes = {3: "REQUEST_PATH_POLICY", 4: "REQUEST_PATH_POLICY", 5: "REQUEST_ROW_COLUMNS",
         6: "REQUEST_PATH_SYMLINK", 7: "REQUEST_ROW_COLUMNS"}
statuses = ["MATCH", "MISMATCH", "INVALID_RECEIPT", "RECEIPT_IO_ERROR", "INVALID_ARTIFACT", "ARTIFACT_IO_ERROR"]
lines = pathlib.Path(filename).read_text(encoding="utf-8").splitlines()
actual = []
for line in lines[:len(expected)]:
    item = re.fullmatch(r"line=(\d+) status=([A-Z_]+) (.+)", line)
    assert item, line
    number, status, detail = int(item[1]), item[2], item[3]
    actual.append((number, status))
    if status == "REJECTED":
        assert detail == "code=" + codes[number]
    elif status == "MATCH":
        assert detail == "filenameMatch=true sizeMatch=true digestMatch=true"
    else:
        assert detail.startswith("diagnostic=")
assert actual == expected, actual
counts = collections.Counter(status for _, status in actual)
rejected = counts["REJECTED"]
summary = [f"accepted={len(actual)-rejected}", f"rejected={rejected}"]
summary += [f"{status}={counts[status]}" for status in statuses]
summary += [f"totalRows={len(actual)}", f"allMatched={str(all(s == 'MATCH' for _, s in actual)).lower()}"]
assert lines[len(actual):] == summary, lines
print("Line order=" + ",".join(f"{n}:{s}" for n,s in actual))
print(f"Rows={len(actual)}; accepted={len(actual)-rejected}; rejected={rejected}")
print("PASS independent physical-line and batch summary verification")
