# Preparation versus publication

The shared private preparation routine returns either an exact physical-line InvalidRow or an immutable list of validated changes. It owns the bounded reader, worker pool, ordered Future reconciliation and cancellation; it has no writer call. Both public entry points reuse it and check interruption before any submit.

The legacy method returns NoChanges for a header-only manifest. The conditional method requires a VersionedSurveyBatchPort and a nonnegative expected token before opening the file. It submits exactly once, including an empty list for header-only input, and transparently carries VersionMatched or StaleVersion. Input validation takes precedence over stale checks at this boundary because no invalid input reaches the port. The store still checks stale before business validation of accepted commands. A fresh snapshot and explicit caller decision are required after stale; infrastructure failure is propagated without automatic retry.
