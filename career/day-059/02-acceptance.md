# M11 interim checkpoint — not yet accepted

| Criterion | State |
|---|---|
| Repeatable dependency-managed build | Maven POM pinned to Java 21, JUnit test scope, plugin versions; offline Maven model validation passed. Full clean verify and Maven archive not yet observed locally due environment plugin access and stripped compiler. Independent CI configured, result pending. |
| Unit testing | JUnit Platform 47 cases (45 existing packaged regression mains + two native cases) passed using independent console. Make 53 mains, 1,759 checks passed; no double counting. |
| Static checks | Pending Day 60. |
| Documented local setup | BUILD.md and independent reproduction commands recorded. |

Keep M11 planned until full Maven lifecycle, archive parity, static checks and setup criteria have observed evidence.
