"""Independent check of the CLI observation fields for a stable artifact."""
import datetime
import hashlib
import pathlib
import sys

artifact, receipt = map(pathlib.Path, sys.argv[1:])
lines = receipt.read_text(encoding="utf-8").splitlines()
pairs = [line.split("=", 1) for line in lines]
assert [p[0] for p in pairs] == ["filename", "bytes", "sha256", "observedAt", "provenance"]
values = dict(pairs)
digest = hashlib.sha256()
count = 0
with artifact.open("rb") as stream:
    while chunk := stream.read(4096):
        count += len(chunk)
        digest.update(chunk)
assert values["filename"] == artifact.name
assert values["bytes"] == str(count)
assert values["sha256"] == digest.hexdigest()
assert datetime.datetime.fromisoformat(values["observedAt"].replace("Z", "+00:00")).tzinfo is not None
assert values["provenance"] == "LOCAL_READ_SHA256"
print(f"Independent filename={artifact.name}; bytes={count}")
print("Independent SHA-256=" + digest.hexdigest())
print("PASS independent receipt observation parity")
