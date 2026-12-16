# ATSJ-023 — Numeric review requirements
- Reuse the verified accepted-survey list and existing predicate policies. A summary counts matching records, images and bytes separately.
- Snapshot and materialize the matching list once; do not mutate the registry or repeatedly evaluate predicates for each measurement.
- Use sequential primitive streams: mapToInt for extrema and average, mapToLong for exact integer totals, mapToDouble for mean per-survey byte ratio.
- Nonnegative domain values: widen image counts before addition and reject long overflow via Math.addExact. Do not return silently wrapped totals.
- Empty matches: record/image/byte totals zero; min/max and mean/weighted averages absent. Distinguish a legitimate zero-byte result from absent data.
- Mean of survey byte ratios weights surveys equally; total bytes divided by total images weights images equally. Display rounded doubles only, not exact decimal claims.
- Keep the existing registry, review CLI and archive main. Add a new numeric review CLI and regression checks.
