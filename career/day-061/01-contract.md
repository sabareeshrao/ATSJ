# Day 061 — Concurrent registry publication contract

The Day 56 BatchSurveyStore guarantees all-or-nothing staging for a single owner; Day 58 parallel workers validate independently before a caller-thread submission. Neither grants safe competing store owners. Two simultaneous batch writers can copy the same current registry, stage different commands and let a later assignment discard an earlier successful publication.

Extend this local adapter so register, update, find, size, snapshot and apply each have one shared synchronization boundary. An accepted batch is visible as one ordered state transition; rejected batches publish nothing. Exact IDs, first-registration order, replacement identity and immutable independent snapshots remain unchanged. Both batch and legacy single writes must participate. Readers see one committed snapshot, never a partially staged batch; separate calls do not constitute one transaction.

Keep application ports and the original SurveyRegistry single-owner primitive unchanged. No remote persistence, distributed locks, fairness, wait-free reads, cross-process guarantee or throughput claim. Caller-owned lists must not be mutated while input is copied. Test bounded competing operations with latches/futures, timeout and explicit shutdown; a successful stress run is not formal proof of all schedules.
