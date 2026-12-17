# Independent practice — CLI session

1. Create a valid seed TSV with a unique survey and another TSV with two unique IDs. Predict the two receipt lines, local versions, and exit status for expected tokens 0 and 1. Run against the packaged JAR and compare.
2. Make the subsequent file header-only. Predict the difference between a matching and stale token. Verify the seed state is unchanged.
3. Modify a late row to repeat the seed ID. Verify exit 3, physical line diagnostic, and no accepted prefix.
4. Run twice with the same arguments. Explain why the same version numbers do not indicate shared durable state.
5. Reproduce invalid token overflow before seed, then use the injected lost-acknowledgement test to explain why exit 6 must not trigger a blind retry.
6. Register a new executable regression while keeping compilation scope and independent test inventories aligned; prove it executes, not just that the lists match.

Evidence is your own command/output and explanation; do not mark competency mastered solely from replay.
