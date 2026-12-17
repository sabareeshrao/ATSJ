# Independent byte-level and audit CSV parity for accepted decision workflow.
import csv, hashlib, pathlib, sys
base = pathlib.Path(sys.argv[1])
reports = [dict(line.split("=",1) for line in (base/f"{name}.txt").read_text().splitlines()
                if line.startswith(("root=", "tip="))) for name in ("start","active","finished")]
root = reports[0]["root"]
assert all(r["root"] == root for r in reports)
digests = [r["tip"] for r in reports]
assert len(set(digests)) == 3 and digests[0] == root
for i, digest in enumerate(digests):
    data = (base/"entries"/(digest+".entry")).read_bytes()
    assert hashlib.sha256(data).hexdigest() == digest
    assert data.splitlines()[1] == b"parent="+(digests[i-1].encode() if i else b"ROOT")
    assert sum(line.startswith(b"D\t") for line in data.splitlines()) == 2*i
with (base/"audit.csv").open(newline="",encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
assert [(r["line"],r["revision"],r["action"]) for r in rows] == [
    ("2","1","BEGIN_REVIEW"),("2","2","COMPLETE_REVIEW"),("3","1","BEGIN_REVIEW"),("3","2","DEFER")]
assert rows[2]["reason"] == 'Inspect, "source"'
assert all(r["reviewId"] == "REVIEW-53" for r in rows)
assert [(r["originalStatus"],r["toState"]) for r in rows] == [
    ("REJECTED","IN_REVIEW"),("REJECTED","REVIEWED"),("MISMATCH","IN_REVIEW"),("MISMATCH","DEFERRED")]
print("PASS independent 3 fingerprint-named entries, 2 parent links, 4 audit decisions and CSV reason round-trip")
