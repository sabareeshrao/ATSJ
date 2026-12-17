# Independent output/ancestry oracle over the actual envelope bytes.
import hashlib, pathlib, sys
root, active, tip, result = map(pathlib.Path, sys.argv[1:])
entries = [p.read_bytes() for p in (root, active, tip)]
digests = [hashlib.sha256(entry).hexdigest() for entry in entries]
assert entries[0].splitlines()[1] == b"parent=ROOT"
for child, parent in zip(entries[1:], digests): 
    assert child.splitlines()[1] == ("parent=" + parent).encode()
rows = result.read_text().splitlines()
assert rows == ["result=ANCESTRY_VERIFIED edges=2 decisions=4"] + [
    f"generation={i} fingerprint={h}" for i, h in enumerate(digests)]
print("PASS independent digest order, both parent fields, two edges and four accepted decisions")
