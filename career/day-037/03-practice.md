# Independent practice
1. Reproduce the isolated buffered-file defect; explain why write and close are distinct and why a buffered Writer can delay bytes.
2. Compare the streaming CSV to the old String CSV using byte comparison and an independent reader. Add duplicate, quoted and Unicode identifiers; exercise the caller-owned Writer without closing it.
3. Fail a write part-way through, use a malformed surrogate to trigger a close-time encoding failure, and verify old destination bytes survive both. Inspect the original exception and suppressed exception chain.
4. Explain why incremental output is not the same as bounded-memory ingestion: the snapshot, selected identifiers and underlying registry still reside in memory.
