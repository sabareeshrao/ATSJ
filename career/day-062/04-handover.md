# Day 062 handover

The in-process registry has one coherent monotonically advancing generation, atomic conditional publication with typed stale conflicts and a compatible optional application-owned port. All write paths invalidate older intentions; rejected/no-op operations do not. Existing unconditional contracts remain intentionally unconditional. Token scope is one store lifetime, with no durable or cross-process guarantee.

Day 63: integrate conditional publication into bounded parallel manifest intake. Reuse the existing parser, bounded worker validation, cancellation and input-order reconciliation. Expose an explicit expected-version import path using the application-owned conditional port; no worker may publish. Demonstrate a competing commit during parsing, stale result with zero partial writes, physical-line validation preservation, header-only policy and backward-compatible unconditional import. Do not automatically retry stale input without a new caller decision.
