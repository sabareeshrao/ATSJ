import csv
import sys
from pathlib import Path
from collections import Counter
mode, file, summary = sys.argv[1:]
header = ["line", "status", "code", "filenameMatch", "sizeMatch", "digestMatch"]
raw = Path(file).read_bytes()
assert raw.endswith(b"\r\n") and raw.replace(b"\r\n", b"").find(b"\n") < 0
with open(file, encoding="utf-8", newline="") as stream:
    records = list(csv.reader(stream))
assert records[0] == header
match = ["MATCH", "", "true", "true", "true"]
expected = {
    "mixed": [match, ["REJECTED", "REQUEST_PATH_POLICY", "", "", ""],
              ["MISMATCH", "", "true", "true", "false"],
              ["ARTIFACT_IO_ERROR", "ARTIFACT_IO_ERROR", "", "", ""],
              ["RECEIPT_IO_ERROR", "RECEIPT_IO_ERROR", "", "", ""],
              ["INVALID_RECEIPT", "INVALID_RECEIPT", "", "", ""], match],
    "valid": [match, match],
    "empty": [],
}[mode]
assert records[1:] == [[str(i), *row] for i, row in enumerate(expected, 2)]
counts = Counter(row[1] for row in records[1:])
values = dict(line.split("=", 1) for line in Path(summary).read_text().splitlines())
statuses = ["REJECTED", "MATCH", "MISMATCH", "INVALID_RECEIPT", "RECEIPT_IO_ERROR", "INVALID_ARTIFACT", "ARTIFACT_IO_ERROR"]
assert all(int(values[s]) == counts[s] for s in statuses)
assert int(values["totalRows"]) == len(expected)
assert values["allMatched"] == str(counts["MATCH"] == len(expected)).lower()
assert sum(counts.values()) == len(expected)
print("Physical rows=" + ",".join(row[0] + ":" + row[1] for row in records[1:]))
print("Counts=" + ", ".join(f"{s}:{counts[s]}" for s in statuses))
print("Exact six-column schema; flags and stable codes verified; no raw diagnostic fields")
print("PASS independent CSV report round trip and summary reconciliation")
