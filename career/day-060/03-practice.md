# Independent practice

1. On a full JDK 21, run the isolated lint probe. Explain why a warning alone becomes build failure with -Werror and identify the four serial diagnostics. Do not remove the fixes from the main tree.
2. Run the corrupt archive probe. Compare its exit/status with a valid checksum-verified bootstrap. Explain why downloading a version-specific URL alone is not enough.
3. Run the strict Make path and Maven clean verify. Identify the distinct counts (53 main-based entry points, 47 JUnit cases) and why they overlap.
4. Use the offline reproducibility script. Inspect the two digests and exactly what byte equality does and does not establish. Change a harmless source comment in a disposable branch, rebuild, and reason whether byte equality is guaranteed across distinct inputs.
5. Diagnose a simulated Central outage: distinguish model validation, cache miss, remote resolution, compilation, tests and packaging. Never bypass TLS or checksum verification just to continue.

Record commands, exits and your explanations before self-assessing competencies.
