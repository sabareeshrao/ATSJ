# ATSJ-027 — Immutable record-based review output
Introduce Java language records as read-only projections, not replacements for the accepted survey or mutable registry. A scalar SurveyReviewValue carries the exact ID, positive image count and nonnegative bytes; its component accessors and generated value equality describe the projection, not all domain attributes such as coordinates.

A SurveyReviewReport holds the ranked projection list in encounter order. Reject null lists and elements; use List.copyOf in its compact constructor so neither a caller's original list nor the accessor can change the report. Empty results remain valid; first() returns Optional.empty().

Reuse the Day 26 selection and Day 22 ranking contracts. Optional selection maps to a value only when present; the ranked report projects every matching survey in deterministic order. No store writes, no alternate eligibility evaluation, no change to the old domain or lookup API. Verify alias isolation, invalid inputs, value equality, unchanged registry and snapshot independence after a later explicit update.
