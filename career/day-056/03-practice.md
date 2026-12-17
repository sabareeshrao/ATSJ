# Independent practice
- Predict the naive loop's before/after snapshots on a late duplicate, then run the negative fixture. Explain why the original insert-only contract behaved correctly per call but not as a batch.
- Use a mixed INSERT/REPLACE list to register two surveys and replace one earlier ID. Predict the counts, exact insertion order and old snapshot identity before running a small test.
- Insert the same String ID with a different survey value; then try a missing replacement after a valid insert. Demonstrate both rejections with unchanged state.
- Explain why HashSet<String> is used for membership, LinkedHashMap preserves insertion order inside the registry, and the full stage/swap operation costs O(n+k) expected work and extra memory. Do not claim concurrent atomicity.
- Explain how you would test an alternate adapter against SurveyStore without changing a domain consumer. Independently reproduce the packaged report and compare exact totals.
