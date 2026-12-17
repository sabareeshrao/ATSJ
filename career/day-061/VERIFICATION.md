# Day 061 — Actual reference execution

Local Linux/OpenJDK 21 compiler module (no javac launcher/--release metadata); hosted full Temurin JDK 21, pinned Maven 3.9.9. Commands run from career/project. Baseline fixture executed against the original Day 60 source prior to fix. The observed failure is scheduling-dependent and exposes a limitation outside the prior single-owner contract. See [evidence](evidence/) for raw local and selected actual hosted logs.

## D061-A04


Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-061/setup/focused-regression.sh (original Day 60 production source, new test fixture)
Focused strict compilation: exit 0
Exception in thread "main" java.lang.AssertionError: LOST_PUBLICATION round=0 results=Pair[first=Applied[inserted=2, replaced=0, total=130], second=Applied[inserted=2, replaced=0, total=130]] expectedSize=132 actualSize=130
	at com.atsj.survey.service.ConcurrentBatchSurveyStoreTest.require(ConcurrentBatchSurveyStoreTest.java:23)
	at com.atsj.survey.service.ConcurrentBatchSurveyStoreTest.disjointBatches(ConcurrentBatchSurveyStoreTest.java:75)
	at com.atsj.survey.service.ConcurrentBatchSurveyStoreTest.main(ConcurrentBatchSurveyStoreTest.java:198)
Exit code: 1
```

## D061-A13


Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-061/setup/focused-regression.sh (corrected synchronized production source)
Focused strict compilation: exit 0
PASS 64 disjoint batch races retain both complete publications and distinct commit totals
PASS seed order, batch command order and prior snapshots preserved in every race
PASS 64 duplicate races have exactly one winner and typed loser at command index 1
PASS losing prefix never appears and winner retains the shared ID value
PASS 64 legacy register versus batch races retain every accepted write
PASS 64 legacy update versus batch races preserve both replacements and original order
PASS 1,024 paired publications and 2,048 reader snapshots completed
PASS retained snapshot still shows generation 1
PASS final snapshot shows generation 1025
PASS retained snapshot remains unmodifiable
PASS individual read operations remain compatible
PASS empty batch returns committed total
PASS concurrent intake through unchanged application port
PASS both accepted port writes present
PASS bounded executor terminated
15 checks passed
Exit code: 0
```

## D061-A15


Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh packaged/verify-registry.sh
Packaged regression registry parity: 46 entry points
Historical Make entry points: 8
Exit code: 0
```

## D061-A16


Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-060/setup/local-strict-check.sh /tmp/atsj-maven/junit/junit-platform-console-standalone-1.11.4.jar
Compiling 125 packaged production sources
Compiling 46 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=54; assertion-reporting mains=53; checks=1774
Strict JUnit test compilation: exit 0 (no warnings)

[Selected JUnit summary; full assertion trace in local-strict.log]
Test run finished after 1060 ms
[         6 containers found      ]
[         0 containers skipped    ]
[         6 containers started    ]
[         0 containers aborted    ]
[         6 containers successful ]
[         0 containers failed     ]
[        48 tests found           ]
[         0 tests skipped         ]
[        48 tests started         ]
[         0 tests aborted         ]
[        48 tests successful      ]
[         0 tests failed          ]
Exit code: 0
```

## D061-A17


Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-059/setup/verify-make-archive.sh
Artifact exists and is nonempty
com/atsj/survey/cli/ManifestImportDemo.class
Main-Class: com.atsj.survey.cli.ManifestImportDemo
Exact production class set: 220
No extra non-class payload (no Java source or TSV fixture)
Line 2: ACCEPTED
Line 3: ACCEPTED
Line 4: DUPLICATE_ID
Line 5: INVALID_NUMERIC_FIELD
Line 6: INVALID_NUMERIC_FIELD
Line 7: INVALID_COLUMN_COUNT
Line 8: INVALID_COUNT
Line 9: INVALID_LATITUDE
Line 10: INVALID_COLUMN_COUNT
Line 11: ACCEPTED
Line 12: ACCEPTED
Attempted=11 Accepted=4 Rejected=7
Registry size=4 Total images=37
Exit code: 0
```

## D061-A18


Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven 3.9.9

```text
$ GitHub Actions job 154681485234: strict Make, pinned Maven clean verify and archive CLI (selected actual log lines)
GitHub Actions run 50160406828, job 154681485234, code commit 282a6498c3dbc68f2a5ba8918596e1663bc174e1
Selected actual log lines (timestamps preserved, ANSI formatting removed):
2026-12-17T21:20:47.3249884Z apache-maven-3.9.9-bin.tar.gz: OK
2026-12-17T21:20:47.5770244Z Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
2026-12-17T21:20:47.5772007Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:20:47.8770320Z javac 21.0.13.1
2026-12-17T21:20:47.8770574Z Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
2026-12-17T21:20:47.8771367Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:20:47.8816423Z Toolchain accepted: full JDK 21 and Maven 3.9.9
2026-12-17T21:20:47.9043412Z Packaged regression registry parity: 46 entry points
2026-12-17T21:20:47.9084728Z Historical Make entry points: 8
2026-12-17T21:20:47.9139930Z ##[group]Run make package JAVAC_FLAGS='--release 21 -encoding UTF-8 -Xlint:all -Werror'
2026-12-17T21:20:47.9248618Z Compiling 125 packaged production sources
2026-12-17T21:20:49.5968007Z Compiling 46 packaged test sources
2026-12-17T21:20:51.3470424Z Compiling 45 historical sources
2026-12-17T21:20:56.2061624Z PASS 64 disjoint batch races retain both complete publications and distinct commit totals
2026-12-17T21:20:56.2229013Z PASS 64 duplicate races have exactly one winner and typed loser at command index 1
2026-12-17T21:20:56.2348103Z PASS 64 legacy register versus batch races retain every accepted write
2026-12-17T21:20:56.2348714Z PASS 64 legacy update versus batch races preserve both replacements and original order
2026-12-17T21:20:56.2446085Z PASS 1,024 paired publications and 2,048 reader snapshots completed
2026-12-17T21:20:56.2562752Z PASS both accepted port writes present
2026-12-17T21:20:56.2565170Z PASS bounded executor terminated
2026-12-17T21:20:56.2565935Z 15 checks passed
2026-12-17T21:20:56.5656494Z All configured test entry points completed successfully.
2026-12-17T21:20:56.7136314Z Packaged build/dist/atsj-manifest.jar
2026-12-17T21:20:56.7166418Z ##[group]Run mvn -B -ntp -C clean verify
2026-12-17T21:20:57.8597179Z [INFO] Compiling 125 source files with javac [debug release 21] to target/classes
2026-12-17T21:20:59.3253834Z [INFO] Compiling 48 source files with javac [debug release 21] to target/test-classes
2026-12-17T21:21:00.7809240Z [INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.029 s -- in com.atsj.survey.build.AcceptedSurveyJUnitTest
2026-12-17T21:21:01.4419024Z PASS 64 disjoint batch races retain both complete publications and distinct commit totals
2026-12-17T21:21:01.4454392Z PASS 64 duplicate races have exactly one winner and typed loser at command index 1
2026-12-17T21:21:01.4470303Z PASS 64 legacy register versus batch races retain every accepted write
2026-12-17T21:21:01.4470976Z PASS 64 legacy update versus batch races preserve both replacements and original order
2026-12-17T21:21:01.4471553Z PASS 1,024 paired publications and 2,048 reader snapshots completed
2026-12-17T21:21:01.4474588Z PASS both accepted port writes present
2026-12-17T21:21:01.4474944Z PASS bounded executor terminated
2026-12-17T21:21:01.4475276Z 15 checks passed
2026-12-17T21:21:01.4568510Z [INFO] Tests run: 46, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.676 s -- in com.atsj.survey.build.PackagedRegressionTest
2026-12-17T21:21:01.4776981Z [INFO] Tests run: 48, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:21:01.7379265Z [INFO] BUILD SUCCESS
2026-12-17T21:21:01.8104818Z Exact Maven production class set: 220
2026-12-17T21:21:01.8105256Z Only expected Maven metadata; no JUnit, test, historical or fixture payload
2026-12-17T21:21:01.8105629Z Executable manifest Main-Class verified
2026-12-17T21:21:01.8652360Z Attempted=11 Accepted=4 Rejected=7
2026-12-17T21:21:01.8695528Z Registry size=4 Total images=37
Exit code: 0
```

## D061-A19


Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven 3.9.9

```text
$ GitHub Actions job 154681485234: sh tooling/verify-reproducible.sh "$(command -v mvn)" (selected actual log lines)
GitHub Actions run 50160406828, job 154681485234, code commit 282a6498c3dbc68f2a5ba8918596e1663bc174e1
Selected actual log lines (timestamps preserved, ANSI formatting removed):
2026-12-17T21:21:01.8763822Z ##[group]Run sh tooling/verify-reproducible.sh "$(command -v mvn)"
2026-12-17T21:21:03.0199185Z [INFO] Compiling 125 source files with javac [debug release 21] to target/classes
2026-12-17T21:21:04.4196055Z [INFO] Compiling 48 source files with javac [debug release 21] to target/test-classes
2026-12-17T21:21:05.7203228Z [INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.033 s -- in com.atsj.survey.build.AcceptedSurveyJUnitTest
2026-12-17T21:21:06.3728548Z PASS 64 disjoint batch races retain both complete publications and distinct commit totals
2026-12-17T21:21:06.3733742Z PASS 64 duplicate races have exactly one winner and typed loser at command index 1
2026-12-17T21:21:06.3735469Z PASS 64 legacy register versus batch races retain every accepted write
2026-12-17T21:21:06.3736094Z PASS 64 legacy update versus batch races preserve both replacements and original order
2026-12-17T21:21:06.3736687Z PASS 1,024 paired publications and 2,048 reader snapshots completed
2026-12-17T21:21:06.3740427Z PASS both accepted port writes present
2026-12-17T21:21:06.3740863Z PASS bounded executor terminated
2026-12-17T21:21:06.3741222Z 15 checks passed
2026-12-17T21:21:06.3940358Z [INFO] Tests run: 46, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.674 s -- in com.atsj.survey.build.PackagedRegressionTest
2026-12-17T21:21:06.4163182Z [INFO] Tests run: 48, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:21:06.6610807Z [INFO] BUILD SUCCESS
2026-12-17T21:21:06.7083210Z First build SHA-256:  dd57dca4cc3a3ad69cc82848d9f17daa88b94749bcecea0aacf86a11287cffd4
2026-12-17T21:21:06.7083619Z Second build SHA-256: dd57dca4cc3a3ad69cc82848d9f17daa88b94749bcecea0aacf86a11287cffd4
2026-12-17T21:21:06.7090756Z Byte-identical archives from two clean builds (same toolchain)
Exit code: 0
```

[Day 61 hosted CI](https://github.com/sabareeshrao/ATSJ/actions/runs/50160406828). Local focused 15 named checks added (bounded repeated invariants are not counted individually). 54 Make mains / 1,774 existing-plus-new checks; 48 JUnit cases, 46 bridged plus two native. Full hosted clean verify and offline repeat succeeded with byte-identical archives; exact production class set remains 220. No proof of all possible schedules, throughput, cross-process or durable isolation, production readiness or learner mastery.
