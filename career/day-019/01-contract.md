# Reusable type-safe review pages
- The existing registry exposes accepted-survey snapshots; the manifest importer exposes ordered per-row outcomes.
- Both need a small read-only review window, but their element types differ. Introduce one Page<T> without Object casts, raw collections or duplicating registry logic.
- Zero-based offset in [0, total], strictly positive limit; offset == total gives an empty page. Protect offset+limit from overflow.
- Preserve insertion order, total and offset; immutable shallow snapshot of selected elements. Reject null source and invalid bounds; selected null elements are rejected by List.copyOf.
- Generic factory may consume a list of any subtype of the requested result type. Demonstrate initial invariance failure and corrected producer wildcard.
- Review accepted survey and import diagnostics independently without altering stored data or existing JAR entry point.
- Compile, run and test the actual source; no database pagination, concurrency guarantee, deep copy or learner mastery claim.
