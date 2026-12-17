# Day 036 handover
- CSV is now persisted using explicit NIO Path and UTF-8 staging, no-clobber hard-link creation or opt-in atomic replacement. Provider constraints and cleanup semantics are documented. All existing CSV and manifest behavior is retained.
- The default write truncation defect was reproduced and corrected with an explicit publication mode. Independent parsing verifies the files, including header-only and large metadata cases.
- Next: buffered streaming CSV output with Writer and explicit resource ownership; avoid constructing the entire export String while preserving schema and publication policy.
- Brief English mentor notes; detailed upgrade and learner assessment pending.
