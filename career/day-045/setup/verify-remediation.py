import csv
import re
import sys
from collections import Counter
from pathlib import Path

source, output, raw_limit = sys.argv[1:]
limit = int(raw_limit)
priority = {"PATH_REVIEW": 10, "INTEGRITY_REVIEW": 20, "MANIFEST_FORMAT": 30,
            "RECEIPT_REVIEW": 40, "ARTIFACT_REVIEW": 50}
with open(source, encoding="utf-8", newline="") as stream:
    rows = list(csv.DictReader(stream))
issues = []
for row in rows:
    status, code = row["status"], row["code"]
    if status == "MATCH":
        continue
    if status == "REJECTED":
        category = "MANIFEST_FORMAT" if code == "REQUEST_ROW_COLUMNS" else "PATH_REVIEW"
    elif status == "MISMATCH":
        category = "INTEGRITY_REVIEW"
    elif status in ("INVALID_RECEIPT", "RECEIPT_IO_ERROR"):
        category = "RECEIPT_REVIEW"
    else:
        assert status in ("INVALID_ARTIFACT", "ARTIFACT_IO_ERROR")
        category = "ARTIFACT_REVIEW"
    issues.append((int(row["line"]), category, status, code or "NONE"))
counts = Counter(item[1] for item in issues)
expected = sorted(issues, key=lambda item: (priority[item[1]], item[0]))[:limit]
summary, actual = {}, []
for line in Path(output).read_text().splitlines():
    if line.startswith("rank="):
        m = re.fullmatch(r"rank=(\d+) line=(\d+) category=(\w+) status=(\w+) code=(\w+)", line)
        assert m and int(m[1]) == len(actual)+1
        actual.append((int(m[2]), m[3], m[4], m[5]))
    else:
        key, value = line.split("=", 1)
        summary[key] = int(value)
assert actual == expected
assert summary == {"totalRows": len(rows), "limit": limit, "totalIssues": len(issues),
                    "selected": len(expected), "omitted": len(issues)-len(expected),
                    **{key: counts[key] for key in priority}}
print("Full-sort oracle lines=" + ",".join(str(item[0]) for item in expected))
print("Total issues=" + str(len(issues)) + "; selected=" + str(len(actual)) + "; omitted=" + str(summary["omitted"]))
print("PASS independent full-sort priority oracle and category totals")
