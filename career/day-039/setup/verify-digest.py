"""Independent streaming SHA-256 reference; run from career/project."""
import hashlib
import pathlib
import re
import sys

artifact, digest_file = map(pathlib.Path, sys.argv[1:])
expected = digest_file.read_text(encoding="ascii").strip()
assert re.fullmatch("[0-9a-f]{64}", expected)
digest = hashlib.sha256()
with artifact.open("rb") as source:
    while block := source.read(4096):
        digest.update(block)
actual = digest.hexdigest()
print(f"Artifact={artifact.name}; bytes={artifact.stat().st_size}")
print("Java SHA-256=" + expected)
print("Python SHA-256=" + actual)
assert actual == expected, "Independent digest mismatch"
print("PASS independent SHA-256 parity")
