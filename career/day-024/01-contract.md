# Grouped survey reporting
- Group accepted survey records using image-count bands: SMALL (1–9), MEDIUM (10–19), LARGE (20+). Local report thresholds, not an external business policy.
- Apply a selection predicate before grouping; only present bands become keys, in enum declaration order.
- Partition the entire snapshot using one predicate: false and true both exist, even when input is empty.
- Compute Day 23 numeric summaries per bucket; check long totals per bucket, preserve optional empty metrics and weighted ratios. Global totals can overflow even when individual buckets fit.
- Return read-only maps of immutable summaries; do not mutate the registry. No grouping by source category (not stored on AcceptedSurvey).
