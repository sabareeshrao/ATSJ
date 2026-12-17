"""Independent verifier for the bounded canonical v1 receipt document."""
import datetime
import hashlib
import pathlib
import sys

artifact, receipt = map(pathlib.Path, sys.argv[1:])
raw = receipt.read_bytes()
assert len(raw) <= 4096
text = raw.decode("utf-8", errors="strict")
lines = text.split("\n")
assert len(lines) == 7 and lines[0] == "ATSJ-RECEIPT/1" and lines[-1] == ""
keys = ["filename", "bytes", "sha256", "observedAt", "provenance"]
fields = {}
for key, line in zip(keys, lines[1:6]):
    assert line.startswith(key + "=")
    fields[key] = line[len(key)+1:]
digest = hashlib.sha256()
count = 0
with artifact.open("rb") as stream:
    while chunk := stream.read(4096):
        count += len(chunk)
        digest.update(chunk)
assert fields["filename"] == artifact.name
assert fields["bytes"] == str(count)
assert fields["sha256"] == digest.hexdigest()
assert fields["observedAt"].endswith("Z")
assert datetime.datetime.fromisoformat(fields["observedAt"].replace("Z", "+00:00")).tzinfo is not None
assert fields["provenance"] == "LOCAL_READ_SHA256"
assert raw == ("ATSJ-RECEIPT/1\n" + "".join(key + "=" + fields[key] + "\n" for key in keys)).encode("utf-8")
print(f"Version=1; receipt bytes={len(raw)}; artifact={artifact.name}; artifact bytes={count}")
print("SHA-256=" + digest.hexdigest())
print("PASS independent v1 receipt round trip")
