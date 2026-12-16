# Day 020 handover
- Added OrderedViews natural and explicit-comparator methods, producer/consumer bounds; immutable shallow sorted copies retain original source and duplicates.
- SurveyOrders ranks by image count or bytes descending, then ID ascending; no natural order imposed on AcceptedSurvey. Sort before Page<T>.
- Actual narrowing long subtraction gave incorrect ordering for a difference of 4294967296 bytes; Long.compare corrected the same probe.
- 26 newly focused assertions, 277 total, parser probe and clean executable JAR verified. New ordered command shows natural IDs, ranked pages, byte order and unchanged registry (37 images). Original entry remains ManifestImportDemo; 37 production class entries.
- M07 evidence extends already verified core behavior; no advanced milestone claimed. Memory-only single-threaded ordering, no database/concurrent guarantees.
- Next: lambda expressions and reusable functional filtering/predicate composition. Learner assessment pending.
