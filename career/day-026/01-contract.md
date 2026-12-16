# ATSJ-026 — Safe optional review selection
Keep SurveyStore.find unchanged: a valid absent ID returns null; invalid IDs throw. Add a read-only Optional adapter so a missing survey is empty rather than a null dereference. Invalid requests and infrastructure failures must still surface, not silently become empty.

Select an eligible preferred survey first; only if it is absent or fails the predicate, look up the eligible fallback. Validate both IDs and the predicate before any lookup. If the two IDs are identical, do not repeat the lookup or predicate. Keep the chosen survey as Optional; missing both is a normal empty result. A separate required lookup explicitly throws a named not-found error.

Use map for display values, filter for eligibility, flatMap for a stream-produced candidate ID followed by lookup, or for lazy fallback, and orElseGet when computing a fallback label. Compare eager and lazy fallback with actual call counts. Verify present, absent, rejected, invalid and exception cases, exact lookup order and registry parity.
