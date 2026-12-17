# ATSJ-047 — Immutable review sessions and atomic local batches

- Open one session from the prioritized selection of a validation report. Retain its total issue count and omitted count; only the selected work items exist in the session. Preserve their priority order and index them by the full (review ID, physical line) key.
- A command carries an exact key, expected item revision (number of accepted decisions), and an already validated immutable decision. Each batch may address a key only once, in caller order, up to the manifest row bound. Empty batch is a successful no-op.
- Return a typed Applied snapshot or Rejected result with zero-based failing index, key and reason: foreign scope, unknown selected key, duplicate command, revision conflict, disallowed transition or backdated decision. Null/oversized batches and invalid command structure are programming errors, not business results.
- Stage updates in a private ordered map; publish the new immutable session only after the whole batch succeeds. A rejection must leave the original session and all its snapshots unchanged, even if an earlier command was valid.
- Local revision checks detect stale decisions relative to the supplied snapshot, not concurrent writes against a shared database. No persistence, authentication, artifact modification, or automatic repair. Unselected issues are not silently opened.
