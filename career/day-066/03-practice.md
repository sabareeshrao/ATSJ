# Independent practice

1. Run the same seed and intake with default, environment 1 and JVM property 4. Compare actual receipt output and exit status.
2. Set invalid environment plus valid property 3; predict which setting wins. Reverse the validity and verify the program rejects rather than silently falling back.
3. Test a blank property and absent seed path. Observe that configuration fails before file access. Explain why invalid arguments still report usage first.
4. Create two independent local composition sessions, import into one, and compare snapshots. Then deliberately share one supplied port and explain the different ownership semantics.
5. Add a test that checks both configured settings propagation and real ordered result; distinguish checking configured count from instrumenting actual worker scheduling.
6. Independently explain why reading ambient configuration inside the business service would make test isolation harder. Record actual command/output and your explanation rather than auto-rating mastery.
