# Day 022 — Stream review contract

Reuse the Day 021 predicates, Day 020 comparators and Day 019 page factory. Introduce sequential Java Stream pipelines as a declarative alternative to the previous explicit filter/sort loops, keeping the original APIs intact.

- Explain source, lazy intermediate filter/map/sorted/limit stages, terminal toList/findFirst and one-use stream lifecycle. Reproduce IllegalStateException when reusing a consumed stream and correct by creating a fresh pipeline.
- Validate source, rule, order and limit; reject null elements before callbacks. Use an immutable shallow snapshot, stable ordered sequential sorting and unmodifiable terminal result. No callback isolation, database or parallel guarantee.
- Complete ranked list for page metadata; separate bounded ID preview which sorts before limiting and maps AcceptedSurvey to String. A limit of zero is valid. Sorting is stateful and may inspect all matches even with limit.
- First matching ID uses encounter order, not ranking; Optional.empty when absent. Short-circuit with findFirst, do not use count as proof of callback execution.
- Verify parity against existing imperative views, short-circuit traces, empty and boundary cases, matching page totals, unchanged registry/order/37 images and compatibility of all JAR entry points.
