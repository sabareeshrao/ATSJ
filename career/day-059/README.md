# Day 059 — Maven dependency management and JUnit regression integration

26 substantive actions, steps 1112–1137. Brief English mentor notes; detailed upgrade pending. 47 successful JUnit cases (45 existing mains and two native cases), 1,759 Make checks unchanged. M11 interim.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Specify dependency-managed build migration without dropping legacy tests](../../career/day-059/01-contract.md) | 1112 |
| 09:15 | [Verify downloaded Maven distribution and independent JUnit engine](../../career/day-059/setup/verify-toolchain.sh) | 1113 |
| 09:35 | [Declare Maven project coordinates and Java release settings](../../career/project/pom.xml) | 1114 |
| 09:55 | [Declare pinned JUnit Jupiter as a test-scoped dependency](../../career/project/pom.xml) | 1115 |
| 10:15 | [Separate source roots and pin the clean, resources and compiler plugins](../../career/project/pom.xml) | 1116 |
| 10:35 | [Configure Surefire discovery and fail when tests are missing](../../career/project/pom.xml) | 1117 |
| 10:55 | [Configure executable Maven JAR manifest](../../career/project/pom.xml) | 1118 |
| 11:10 | [Validate the Maven project model offline](../../career/day-059/setup/validate-model.sh) | 1119 |
| 11:30 | [Diagnose Maven Central dependency resolution failure](../../career/day-059/setup/verify-maven.sh) | 1120 |
| 11:50 | [Expose independent existing test inventories](../../career/project/Makefile) | 1121 |
| 12:10 | [Record the explicit Maven bridge regression inventory](../../career/project/packaged/regression-mains.txt) | 1122 |
| 12:30 | [Reproduce regression registry drift with a missing last test](../../career/day-059/setup/run-drift-probe.sh) | 1123 |
| 12:45 | [Implement fail-fast exact registry comparison](../../career/project/packaged/verify-registry.sh) | 1124 |
| 13:00 | [Verify all packaged and historical entries are retained](../../career/project/packaged/verify-registry.sh) | 1125 |
| 13:20 | [Expose each legacy packaged main as a separate dynamic JUnit test](../../career/project/packaged/src/test/java/com/atsj/survey/build/PackagedRegressionTest.java) | 1126 |
| 13:40 | [Preserve original assertion failures through reflective invocation](../../career/project/packaged/src/test/java/com/atsj/survey/build/PackagedRegressionTest.java) | 1127 |
| 14:00 | [Write native JUnit valid and invalid survey tests](../../career/project/packaged/src/test/java/com/atsj/survey/build/AcceptedSurveyJUnitTest.java) | 1128 |
| 14:20 | [Run the independent full clean Make package](../../career/day-059/setup/make-regression.sh) | 1129 |
| 14:45 | [Compile and execute both native and bridged tests using JUnit](../../career/day-059/setup/junit-console.sh) | 1130 |
| 15:10 | [Define exact production-class and metadata verification for Maven archive](../../career/project/packaged/verify-maven-archive.py) | 1131 |
| 15:30 | [Execute independent Make JAR reference consumer](../../career/day-059/setup/verify-make-archive.sh) | 1132 |
| 15:50 | [Configure independent Java build verification on full JDK 21](../../.github/workflows/java-build.yml) | 1133 |
| 16:05 | [Document full developer setup and separate build outputs](../../career/project/BUILD.md) | 1134 |
| 16:20 | [Record M11 interim evidence without premature acceptance](../../career/day-059/02-acceptance.md) | 1135 |
| 16:35 | [Practice test scope, native assertions and registry parity](../../career/day-059/03-practice.md) | 1136 |
| 16:50 | [Hand over remaining M11 verification and static checks](../../career/day-059/04-handover.md) | 1137 |

[Actual execution evidence](VERIFICATION.md) · [M11 interim acceptance](02-acceptance.md) · [Independent practice](03-practice.md) · [Build setup](../project/BUILD.md) · [Communications](../../communications/day-059.md) · [Interview questions](../../interview/day-059.json).
