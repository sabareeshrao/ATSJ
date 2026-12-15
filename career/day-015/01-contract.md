# Day 015 — Interface-based registry contract
Keep the registry's exact-ID insert, replace-only update, lookup, size and ordered snapshot semantics.
Expose a narrow read capability, SurveySnapshotSource, and the full SurveyStore interface that extends it.
Adapt SurveyRegistry to implement SurveyStore without changing its storage or validation logic.
Build a read-only inventory report that receives a snapshot source in its constructor and totals image counts from one fresh snapshot per invocation.
Use a long accumulator; empty snapshot gives zero. Reject a null report dependency.
Verify the same report against the real store and a test-only fixed snapshot source. No Spring, persistence, concurrent writes or dispatch.
