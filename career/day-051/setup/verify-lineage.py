"""Independent whole-envelope SHA256 and exact parent/payload chain checks."""
import hashlib
import sys
from pathlib import Path

root, active, sibling, finished = (Path(p).read_bytes() for p in sys.argv[1:5])
def fingerprint(data):
    return hashlib.sha256(data).hexdigest()
def read(data):
    version, link, payload = data.split(b"\n", 2)
    assert version == b"ATSJ-LINEAGE/1"
    assert link.startswith(b"parent=")
    assert payload.startswith(b"ATSJ-SESSION/1\n")
    return link[7:].decode("ascii"), payload
r, a, s, f = map(read, (root, active, sibling, finished))
assert r[0] == "ROOT"
assert a[0] == s[0] == fingerprint(root)
assert f[0] == fingerprint(active)
assert fingerprint(active) != fingerprint(sibling)
initial, expected_active, expected_finished = (Path(p).read_bytes() for p in sys.argv[5:8])
assert r[1] == initial and a[1] == expected_active and f[1] == expected_finished
assert s[1] == expected_active.replace(b"Inspect mismatch", b"Different mismatch reason")
for name,data in zip(("root", "active", "sibling", "finished"),(root,active,sibling,finished)):
    print(f"{name} bytes={len(data)} sha256={fingerprint(data)}")
print("PASS independent exact payloads, three parent links and divergent sibling fingerprint")
