# Independent practice
1. Predict the exact and narrowed values for Long.MAX_VALUE plus one and twice Long.MAX_VALUE; confirm longValueExact rejects out-of-range values without affecting the original.
2. Construct several independent survey totals, combine them with plus in different orders and verify associativity, empty identity and unchanged operands. Explain why repeated IDs count as occurrences, not distinct surveys.
3. Compare ordinary and large metadata fixtures with the legacy long report. Confirm exact image/byte totals without allocating image data, and explain why old code must not silently convert the new report to long.
4. Test null input, negative totals, impossible combinations, predicate failure and mutation of the caller's list after summary creation. Verify that partitioned summaries add up to the entire report.
