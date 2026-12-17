# Residual risks and next-phase prerequisites
| Risk or outstanding scope | Decision / follow-up |
|---|---|
| No line/branch coverage measured | M11: dependency-managed tests and static checks; select and report instrumented coverage separately if needed. |
| Local in-memory registry, no database atomic updates | M08: codify stable IDs, independent ordering and duplicate/update contracts. Persistence remains P04. |
| Manual wiring, local CLI composition and test doubles | M09: separate domain and infrastructure contracts; exercise alternative adapters. |
| Sequential local file work, no bounded parallel execution | M10: explicit resource ownership, bounded concurrency, cancellation/error behavior and repeatability. |
| Local Make/JDK build; no dependency-managed quality gate | M11: establish repeatable dependency-managed build and automated checks. |
| No native Windows/IDE, HTTP/browser, external authentication or production validation | Later scoped verification; do not infer these from the local CLI. |
| Learner completion not assessed | Independent reproduction and explanation required; no automatic ratings. |
The reference gate may accept P01 with these explicitly outside-scope items carried forward. None of M08–M11 is verified by this decision.
