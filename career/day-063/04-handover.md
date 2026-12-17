# Day 063 handover

Bounded parallel intake now supports explicit expected-version submission through the optional application port. Preparation is shared, the ordered immutable command list is produced after worker shutdown, and the caller alone publishes. Invalid file/row errors precede the storage token check, while stale precedes store-level business rejection; conditional header-only requests verify the token without advancing it. No automatic retries.

Day 64 — structured manifest intake receipts and failure classification. Add a reusable application-facing result projection that distinguishes matched success, stale conflict, known business rejection and input failures with physical-line references, preserves the original typed outcomes and avoids misclassifying uncertain infrastructure failure as a retryable rejection. Verify actual counts and deterministic receipt formatting, including header-only and no-publish cases; avoid changing the underlying batch or parser semantics.
