# Day 040 handover
- Artifact receipts now retain exact basename, measured byte count and SHA-256 from one read, observation Instant and explicit local provenance. Prior digest API uses the shared measurement loop.
- The split observation defect is reproduced and corrected; independent receipt field parity and three separately reported comparison flags verified. Receipts are immutable values, not authenticated documents or filesystem snapshots.
- Next: versioned receipt encoding and strict parsing with explicit UTF-8, bounded input and independent round-trip verification.
- Brief English notes; detailed mentor upgrade and learner assessment pending.
