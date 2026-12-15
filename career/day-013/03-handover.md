# Day 013 handover
Single-threaded per-instance in-memory registry for immutable AcceptedSurvey values, keyed by exact String ID.
Duplicate registration refuses replacement, lookup returns null for missing valid ID, null/blank input is rejected.
Registration order is retained; returned List snapshots are unmodifiable and independent of later inserts.
No external intake contract change; previous APIs and reference behavior remain intact.
M07 collections component has additional evidence; interfaces, value equality and file input remain outstanding.
M08 full registry milestone stays planned pending explicit update behavior and phase prerequisites.
Next: explicit update semantics, ID and value equality contracts; no silent replacement.
Learner assessment pending.
