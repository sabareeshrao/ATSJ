# Day 063 — Actual reference execution

Local Linux/OpenJDK 21 compiler module (no javac launcher/--release metadata); hosted full Temurin JDK 21, pinned Maven 3.9.9. Commands run from career/project. Baseline fixture used original Day 62 source to demonstrate the conditional capability gap, not a defect in the stated unconditional API. See [evidence](evidence/) for actual logs.

## D063-A03

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-063/setup/focused-regression.sh baseline (original Day 62 production source)
Focused strict compilation: exit 0
Observed version=0; competing commit version=1
Legacy intake outcome=Submitted[result=Applied[inserted=1, replaced=0, total=2]]
Final version=2; IDs=[SUR-OTHER, SUR-INTAKE]
Exception in thread "main" java.lang.AssertionError: STALE_INTAKE_PUBLISHED: no conditional import entry point
	at com.atsj.survey.service.ConditionalIntakeGapProbe.main(ConditionalIntakeGapProbe.java:38)
Exit code: 1
```

## D063-A17

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-063/setup/focused-regression.sh fixed (corrected production source)
Focused strict compilation: exit 0
PASS negative token rejected before opening file
PASS missing optional capability rejected before file access
PASS I/O error propagates without conditional publication
PASS legacy header-only remains no write
PASS matched conditional header-only is checked no-op
PASS empty conditional call occurs once on caller and version stays unchanged
PASS stale header-only returns explicit stale version
PASS stale empty call never mutates registry
PASS interrupted header-only conditional import does not publish
PASS matched nonempty conditional import advances exactly once
PASS forced reverse completion observed
PASS conditional list preserves physical encounter order
PASS exactly one caller-only conditional publication
PASS workers terminated before completed request
PASS conditional command list immutable
PASS matched business failure preserves exact index and committed version
PASS matched rejection publishes no prefix or generation
PASS stale precedes store-level duplicate check
PASS earliest physical-line error precedes stale check despite reverse completion
PASS invalid rows never contact conditional port
PASS invalid header before stale check
PASS existing file cap before worker or write
PASS legacy nonempty import remains independently compatible
PASS competing writer commits while parsing is paused
PASS competing commit advanced observed token
PASS conditional import rejects stale token after parsing
PASS conflict reported once without automatic retry
PASS no stale prefix, no version advance, competing commit retained
PASS explicit refreshed decision publishes batch at next generation
PASS ordered final IDs retain competing commit
PASS unexpected worker failure preserved without write
PASS interrupted caller cancels and awaits worker
PASS interruption does not publish
PASS checked write failure propagated by identity without retry
PASS temporary manifest removed
35 checks passed
Exit code: 0
```

## D063-A19

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh packaged/verify-registry.sh
Packaged regression registry parity: 48 entry points
Historical Make entry points: 8
Exit code: 0
```

## D063-A20

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-060/setup/local-strict-check.sh /tmp/atsj-maven/junit/junit-platform-console-standalone-1.11.4.jar
Compiling 126 packaged production sources
Compiling 48 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=56; assertion-reporting mains=55; checks=1848
Strict JUnit test compilation: exit 0 (no warnings)

[Selected JUnit summary; full assertion trace in local-strict.log]
Test run finished after 1030 ms
[         6 containers found      ]
[         0 containers skipped    ]
[         6 containers started    ]
[         0 containers aborted    ]
[         6 containers successful ]
[         0 containers failed     ]
[        50 tests found           ]
[         0 tests skipped         ]
[        50 tests started         ]
[         0 tests aborted         ]
[        50 tests successful      ]
[         0 tests failed          ]
Exit code: 0
```

## D063-A21

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-059/setup/verify-make-archive.sh
Artifact exists and is nonempty
com/atsj/survey/cli/ManifestImportDemo.class
Main-Class: com.atsj.survey.cli.ManifestImportDemo
Exact production class set: 233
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

## D063-A22

Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven 3.9.9

```text
$ GitHub Actions job 154690497510: strict Make, pinned Maven clean verify and archive CLI (selected actual lines)
2026-12-17T21:34:06.0397869Z Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
2026-12-17T21:34:06.0400156Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:34:06.7222471Z Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
2026-12-17T21:34:06.7223385Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:34:06.7272941Z Toolchain accepted: full JDK 21 and Maven 3.9.9
2026-12-17T21:34:06.8755677Z Packaged regression registry parity: 48 entry points
2026-12-17T21:34:06.8802107Z Historical Make entry points: 8
2026-12-17T21:34:06.8841090Z ##[group]Run make package JAVAC_FLAGS='--release 21 -encoding UTF-8 -Xlint:all -Werror'
2026-12-17T21:34:06.8969333Z Compiling 126 packaged production sources
2026-12-17T21:34:09.6205930Z Compiling 48 packaged test sources
2026-12-17T21:34:12.0123785Z Compiling 45 historical sources
2026-12-17T21:34:16.5625857Z 35 checks passed
2026-12-17T21:34:19.0542110Z PASS stale header-only returns explicit stale version
2026-12-17T21:34:19.0663273Z PASS earliest physical-line error precedes stale check despite reverse completion
2026-12-17T21:34:19.0750915Z PASS competing writer commits while parsing is paused
2026-12-17T21:34:19.0754591Z PASS conditional import rejects stale token after parsing
2026-12-17T21:34:19.0759408Z PASS no stale prefix, no version advance, competing commit retained
2026-12-17T21:34:19.0765184Z PASS explicit refreshed decision publishes batch at next generation
2026-12-17T21:34:19.0796472Z PASS checked write failure propagated by identity without retry
2026-12-17T21:34:19.0812712Z 35 checks passed
2026-12-17T21:34:19.5202119Z All configured test entry points completed successfully.
2026-12-17T21:34:19.6959136Z Packaged build/dist/atsj-manifest.jar
2026-12-17T21:34:19.6992896Z ##[group]Run mvn -B -ntp -C clean verify
2026-12-17T21:34:21.2334930Z [INFO] Compiling 126 source files with javac [debug release 21] to target/classes
2026-12-17T21:34:22.9943218Z [INFO] Compiling 50 source files with javac [debug release 21] to target/test-classes
2026-12-17T21:34:25.2087405Z [INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.040 s -- in com.atsj.survey.build.AcceptedSurveyJUnitTest
2026-12-17T21:34:25.6673937Z 35 checks passed
2026-12-17T21:34:26.1168805Z PASS stale header-only returns explicit stale version
2026-12-17T21:34:26.1176042Z PASS earliest physical-line error precedes stale check despite reverse completion
2026-12-17T21:34:26.1178280Z PASS competing writer commits while parsing is paused
2026-12-17T21:34:26.1179164Z PASS conditional import rejects stale token after parsing
2026-12-17T21:34:26.1179921Z PASS no stale prefix, no version advance, competing commit retained
2026-12-17T21:34:26.1180275Z PASS explicit refreshed decision publishes batch at next generation
2026-12-17T21:34:26.1181695Z PASS checked write failure propagated by identity without retry
2026-12-17T21:34:26.1182183Z 35 checks passed
2026-12-17T21:34:26.1338262Z [INFO] Tests run: 48, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.932 s -- in com.atsj.survey.build.PackagedRegressionTest
2026-12-17T21:34:26.1575853Z [INFO] Tests run: 50, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:34:26.4797678Z [INFO] BUILD SUCCESS
2026-12-17T21:34:26.5583544Z Exact Maven production class set: 233
2026-12-17T21:34:26.5584077Z Only expected Maven metadata; no JUnit, test, historical or fixture payload
2026-12-17T21:34:26.5584553Z Executable manifest Main-Class verified
2026-12-17T21:34:26.6226662Z Attempted=11 Accepted=4 Rejected=7
2026-12-17T21:34:26.6277207Z Registry size=4 Total images=37
Exit code: 0
```

## D063-A23

Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven 3.9.9

```text
$ GitHub Actions job 154690497510: sh tooling/verify-reproducible.sh "$(command -v mvn)" (selected actual lines)
2026-12-17T21:34:26.6355999Z ##[group]Run sh tooling/verify-reproducible.sh "$(command -v mvn)"
2026-12-17T21:34:28.0417447Z [INFO] Compiling 126 source files with javac [debug release 21] to target/classes
2026-12-17T21:34:29.8802393Z [INFO] Compiling 50 source files with javac [debug release 21] to target/test-classes
2026-12-17T21:34:31.5602516Z [INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.038 s -- in com.atsj.survey.build.AcceptedSurveyJUnitTest
2026-12-17T21:34:32.0243875Z 35 checks passed
2026-12-17T21:34:32.4549127Z PASS stale header-only returns explicit stale version
2026-12-17T21:34:32.4577781Z PASS earliest physical-line error precedes stale check despite reverse completion
2026-12-17T21:34:32.4583732Z PASS competing writer commits while parsing is paused
2026-12-17T21:34:32.4584592Z PASS conditional import rejects stale token after parsing
2026-12-17T21:34:32.4585304Z PASS no stale prefix, no version advance, competing commit retained
2026-12-17T21:34:32.4585861Z PASS explicit refreshed decision publishes batch at next generation
2026-12-17T21:34:32.4587304Z PASS checked write failure propagated by identity without retry
2026-12-17T21:34:32.4587801Z 35 checks passed
2026-12-17T21:34:32.4730675Z [INFO] Tests run: 48, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.918 s -- in com.atsj.survey.build.PackagedRegressionTest
2026-12-17T21:34:32.4961008Z [INFO] Tests run: 50, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:34:32.8196470Z [INFO] BUILD SUCCESS
2026-12-17T21:34:32.8794013Z First build SHA-256:  87e6ac720acee7ac44635f95821e32226bc231bc9c64c82da50d5511152c9790
2026-12-17T21:34:32.8794718Z Second build SHA-256: 87e6ac720acee7ac44635f95821e32226bc231bc9c64c82da50d5511152c9790
2026-12-17T21:34:32.8803029Z Byte-identical archives from two clean builds (same toolchain)
Exit code: 0
```

[Day 63 hosted CI](https://github.com/sabareeshrao/ATSJ/actions/runs/50162944042). 35 new named checks; 56 Make mains / 1,848 checks; 50 JUnit cases (48 bridged and two native); exact 233 production classes; clean hosted offline repeat byte-identical. One in-process store lifetime and per-invocation file/worker caps only. No distributed guarantee, global throughput/fairness claim, or learner mastery.
