# Day 021 — Functional filtering contract

Extend the in-memory survey review pipeline: take one accepted-survey snapshot, filter the whole snapshot, sort matches using Day 020's comparator, and finally apply the Day 019 page window. The page total refers to matching records, not the full registry. Original records, insertion order and image totals must remain unchanged.

- Use Java's functional interface Predicate<T>; one abstract test method returns boolean, with default composition methods and static factories. Do not create a duplicate domain interface.
- Use generic producer input and consumer predicate. Reject null source, predicate and null elements before invoking the predicate. Preserve source order and duplicates, return an unmodifiable shallow list, invoke the rule once per element in encounter order. Exceptions from the callback propagate; no concurrency or isolation guarantee for a side-effecting callback.
- Domain rules: inclusive nonnegative image and byte minima, exact nonempty case-sensitive ID prefix; captured parameters are effectively final.
- Demonstrate AND, OR and NOT, short-circuit execution, explicit lambda types, inferred types and block syntax. Reproduce and correct an actual non-effectively-final capture compiler error outside production sources.
- Verify a real mixed manifest, combined filters, ranked pages, zero matches, threshold edges, predicate variance, unchanged originals and JAR compatibility. Never change the accepted-survey record or existing default CLI.
