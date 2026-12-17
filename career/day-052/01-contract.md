# ATSJ-052 — Verify complete review ancestry
A review operator receives a saved tip and independently retained tip and root SHA-256 fingerprints. Verify every single-batch edge back to that root using a read-only exact-fingerprint resolver; file lookup never treats the chosen directory as an authenticated store.
- Return immutable root-to-tip fingerprints and accepted-decision total only after complete verification.
- Missing parent, substituted content, invalid edge, wrong anchor and exhausted edge budget are distinct rejections; report the failing fingerprint and count of verified suffix edges, never a complete result.
- Edge budget is inclusive (0–128). Check it before reading another parent. A root at exactly the limit succeeds.
- Work is local, bounded and iterative. No global head, authentication, symlink confinement or transactional storage is implied.
