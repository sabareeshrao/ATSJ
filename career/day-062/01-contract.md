# Day 062 — Versioned snapshot and conditional publication contract

Day 61 serialized each operation, not a caller's read followed later by a write. Two callers may read count 1, independently compute count 2 and submit legal unconditional replacements. Both can be accepted while one intended increment disappears.

Expose an immutable snapshot pairing ordered accepted values with the current per-instance generation under the same monitor. Generation begins at zero; increment once per successful register, update or non-empty batch (including an equal-value replacement, an accepted write event). Duplicate/missing legacy writes, rejected batches and empty batches do not advance it. A failed overflow check must occur before mutation; never wrap and reuse a token.

Add conditional publication by expected generation. Compare inside the same monitor as staging and publication. If stale, return distinct expected/actual version evidence without validating commands against or changing the registry. If matched, preserve original typed Applied or Rejected and return the version observed at the outcome. Empty conditional batch still checks its precondition. Malformed outer arguments are rejected; caller-owned lists must not change during copying. Existing unconditional APIs and existing application write port remain compatible.

The optional application-owned versioned capability must not expose store-specific types. A version is scoped to one store instance/lifetime, not a durable global identifier or authorisation token. Conflict is not an automatic retry instruction: callers must reread, recompute and decide whether to resubmit. No database optimistic locking, distributed consistency or persistence claim.
