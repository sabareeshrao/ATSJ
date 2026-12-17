# Application-facing manifest intake receipts

Expose an opt-in application facade over both original intake methods. Preserve typed applied, empty, row rejection, matched business rejection and stale results; distinguish file validation/encoding, file I/O, worker and uncertain write failures. Keep original result values and exception identities available to trusted callers, and propagate caller interruption unchanged.

Report committed inserts and registry total only when known. Known no-publication outcomes indicate zero committed inserts, not zero attempted or validated input rows. A write failure can occur after a commit; its publication state is UNKNOWN, committed inserts and total are absent, and no automatic retry is allowed. Physical row errors retain their line; business command index i maps to physical line i+2 (the bounded parser preserves every data line). File-level errors have no reliable data line. Legacy header-only has no store total/version; a conditional matched empty receipt includes the observed total/version without a write.

Format a deterministic one-line diagnostic with stable field order, quoted/escaped text values and no exception messages or file paths. This is an application-level diagnostic, not a durable audit record, transport schema, or new import algorithm.
