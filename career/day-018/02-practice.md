# Independent packaging practice
- Build and test from a separate clean checkout; inspect the generated JAR and manifest. Explain the difference between Java source, .class bytecode and a JAR archive.
- Create a plain archive in a disposable output path. Prove java -cp with explicit main works; java -jar cannot find Main-Class. Recreate the archive with the entry point, then run it.
- Make a custom external TSV with valid, malformed and duplicate rows. Run from a different directory using absolute paths; predict line diagnostics and totals. Do not embed user survey data in the JAR.
- Verify test gating using the intentional missing test override; observe nonzero exit and absent artifact. Restore the normal test list and package. Compare actual production class entries; confirm no tests/source/data.
- Record real command output and statuses. Keep the generated artifact local; do not commit build/. Learner assessment remains independent.
