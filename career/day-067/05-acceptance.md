# Day 067 acceptance

- The existing Day 66 raw session boundary classified an empty Path as file I/O failure. The new application request constructor rejects it before service invocation; this is an acceptance gap in the new contract, not a retroactive defect in the trusted raw method.
- Conditional application use case invokes the receipt service once and exhaustively maps all nine receipt variants. Counts, physical diagnostics, conflict tokens and uncertainty remain distinct. No checked exception payload or filesystem path is retained in the result.
- CLI uses the same application result for formatting and process status; original receipt formatter delegates to the same projection, preserving exact historical output. Existing session receipt API remains compatible.
- Focused tests cover input validation, real local store and worker failures, lost acknowledgement without retry, exception exclusion and interruption. Strict full regressions, legacy JAR and actual configuration/operator process acceptance are recorded in [verification](VERIFICATION.md).
- M08–M11 reinforced without a new milestone. Trusted Path is not authorization; upload limits/lifecycle, serialization and durable storage remain later work. Hosted build/Pages verification is independent.
