# Day 062 — Actual reference execution

Local Linux/OpenJDK 21 compiler module (no javac launcher/--release metadata); hosted full Temurin JDK 21, pinned Maven 3.9.9. Commands run from career/project. The baseline fixture ran against the original Day 61 source and establishes a limitation of the intentionally unconditional write contract. See [evidence](evidence/) for actual logs.

## D062-A03

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-062/setup/focused-regression.sh baseline (original Day 61 source)
Focused strict compilation: exit 0
Caller A reads 1; caller B reads 1
A unconditional result: Applied[inserted=0, replaced=1, total=1]
B unconditional result: Applied[inserted=0, replaced=1, total=1]
Final count=2; intended count=3
Exception in thread "main" java.lang.AssertionError: STALE_INTENTION_ACCEPTED: both commands accepted from count 1
	at StaleIntentProbe.main(StaleIntentProbe.java:24)
Exit code: 1
```

## D062-A16

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-062/setup/focused-regression.sh fixed (corrected source)
Focused strict compilation: exit 0
PASS empty registry starts at version 0
PASS legacy register advances version once
PASS duplicate insert and absent update do not advance version
PASS accepted equal replacement advances write-event generation
PASS mixed nonempty batch advances generation once, not per command
PASS mixed batch preserves insertion order
PASS late typed rejection publishes neither prefix nor version
PASS unconditional empty batch leaves generation unchanged
PASS retained snapshot preserves prior generation and values
PASS snapshot values are unmodifiable
PASS record constructor defensively owns caller list
PASS negative expected version rejected
PASS null conditional commands rejected
PASS legacy insert invalidates the older conditional token
PASS legacy update invalidates the older conditional token
PASS unconditional batch invalidates the older conditional token
PASS stale version wins over contained command validation
PASS stale empty batch also rejects
PASS matched empty batch returns same version
PASS matched malformed command preserves exact rejection and version
PASS matched missing replacement remains a business rejection
PASS matched mixed batch publishes one new generation
PASS version and committed ordered values agree
PASS 64 same-version competitions have one matched outcome and one stale 1/2 outcome
PASS stale batch publishes no prefix and winner snapshot is coherent
PASS explicit reread and recomputation restores intended count 3 at version 3
PASS competing-intention executor terminated
PASS 256 paired commits and 512 coherent version/payload reader snapshots
PASS final version and paired values equal 257
PASS legacy insert overflow fails before mutation
PASS legacy update overflow fails before mutation
PASS batch overflow fails before publication
PASS no-op and rejected legacy operations still work at max version
PASS legacy application port remains compatible
PASS application-owned coherent versioned snapshot
PASS adapter translates matched outcome without concrete store types
PASS adapter translates stale expected/actual outcome
PASS adapter preserves matched business rejection and version
PASS port prior snapshot remains unchanged
39 checks passed
Exit code: 0
```

## D062-A18

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh packaged/verify-registry.sh
Packaged regression registry parity: 47 entry points
Historical Make entry points: 8
Exit code: 0
```

## D062-A19

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-060/setup/local-strict-check.sh /tmp/atsj-maven/junit/junit-platform-console-standalone-1.11.4.jar
Compiling 126 packaged production sources
Compiling 47 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=55; assertion-reporting mains=54; checks=1813
Strict JUnit test compilation: exit 0 (no warnings)

[Selected JUnit summary; full assertion trace in local-strict.log]
Test run finished after 1267 ms
[         6 containers found      ]
[         0 containers skipped    ]
[         6 containers started    ]
[         0 containers aborted    ]
[         6 containers successful ]
[         0 containers failed     ]
[        49 tests found           ]
[         0 tests skipped         ]
[        49 tests started         ]
[         0 tests aborted         ]
[        49 tests successful      ]
[         0 tests failed          ]
Exit code: 0
```

## D062-A20

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-059/setup/verify-make-archive.sh
Artifact exists and is nonempty
com/atsj/survey/cli/ManifestImportDemo.class
Main-Class: com.atsj.survey.cli.ManifestImportDemo
Exact production class set: 229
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

## D062-A21

Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven 3.9.9

```text
$ GitHub Actions job 154686513034: strict Make, pinned Maven clean verify and archive CLI (selected actual lines)
2026-12-17T21:28:34.2413711Z Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
2026-12-17T21:28:34.2415911Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:28:35.1430795Z Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
2026-12-17T21:28:35.1431549Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:28:35.1472807Z Toolchain accepted: full JDK 21 and Maven 3.9.9
2026-12-17T21:28:35.2068399Z Packaged regression registry parity: 47 entry points
2026-12-17T21:28:35.2105314Z Historical Make entry points: 8
2026-12-17T21:28:35.2134363Z ##[group]Run make package JAVAC_FLAGS='--release 21 -encoding UTF-8 -Xlint:all -Werror'
2026-12-17T21:28:35.2240585Z Compiling 126 packaged production sources
2026-12-17T21:28:37.6774442Z Compiling 47 packaged test sources
2026-12-17T21:28:39.7170151Z Compiling 45 historical sources
2026-12-17T21:28:42.1863861Z 39 checks passed
2026-12-17T21:28:44.2418489Z 39 checks passed
2026-12-17T21:28:44.6889713Z 39 checks passed
2026-12-17T21:28:44.9265549Z PASS 64 same-version competitions have one matched outcome and one stale 1/2 outcome
2026-12-17T21:28:44.9266624Z PASS stale batch publishes no prefix and winner snapshot is coherent
2026-12-17T21:28:44.9267530Z PASS explicit reread and recomputation restores intended count 3 at version 3
2026-12-17T21:28:44.9301562Z PASS 256 paired commits and 512 coherent version/payload reader snapshots
2026-12-17T21:28:44.9302331Z PASS final version and paired values equal 257
2026-12-17T21:28:44.9650187Z PASS legacy insert overflow fails before mutation
2026-12-17T21:28:44.9650804Z PASS legacy update overflow fails before mutation
2026-12-17T21:28:44.9651260Z PASS batch overflow fails before publication
2026-12-17T21:28:44.9826753Z 39 checks passed
2026-12-17T21:28:45.2631537Z All configured test entry points completed successfully.
2026-12-17T21:28:45.4138355Z Packaged build/dist/atsj-manifest.jar
2026-12-17T21:28:45.4167909Z ##[group]Run mvn -B -ntp -C clean verify
2026-12-17T21:28:46.7972976Z [INFO] Compiling 126 source files with javac [debug release 21] to target/classes
2026-12-17T21:28:48.3793481Z [INFO] Compiling 49 source files with javac [debug release 21] to target/test-classes
2026-12-17T21:28:50.1752691Z 39 checks passed
2026-12-17T21:28:50.5033817Z 39 checks passed
2026-12-17T21:28:50.5534892Z 39 checks passed
2026-12-17T21:28:50.6059340Z PASS 64 same-version competitions have one matched outcome and one stale 1/2 outcome
2026-12-17T21:28:50.6059946Z PASS stale batch publishes no prefix and winner snapshot is coherent
2026-12-17T21:28:50.6060544Z PASS explicit reread and recomputation restores intended count 3 at version 3
2026-12-17T21:28:50.6061647Z PASS 256 paired commits and 512 coherent version/payload reader snapshots
2026-12-17T21:28:50.6062185Z PASS final version and paired values equal 257
2026-12-17T21:28:50.6062623Z PASS legacy insert overflow fails before mutation
2026-12-17T21:28:50.6063086Z PASS legacy update overflow fails before mutation
2026-12-17T21:28:50.6063528Z PASS batch overflow fails before publication
2026-12-17T21:28:50.6074988Z 39 checks passed
2026-12-17T21:28:50.6505848Z [INFO] Tests run: 47, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.719 s -- in com.atsj.survey.build.PackagedRegressionTest
2026-12-17T21:28:50.6525371Z [INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.005 s -- in com.atsj.survey.build.AcceptedSurveyJUnitTest
2026-12-17T21:28:50.6652788Z [INFO] Tests run: 49, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:28:50.9735947Z [INFO] BUILD SUCCESS
2026-12-17T21:28:51.0309712Z Exact Maven production class set: 229
2026-12-17T21:28:51.0310161Z Only expected Maven metadata; no JUnit, test, historical or fixture payload
2026-12-17T21:28:51.0310485Z Executable manifest Main-Class verified
2026-12-17T21:28:51.0889966Z Attempted=11 Accepted=4 Rejected=7
2026-12-17T21:28:51.0935727Z Registry size=4 Total images=37
Exit code: 0
```

## D062-A22

Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven 3.9.9

```text
$ GitHub Actions job 154686513034: sh tooling/verify-reproducible.sh "$(command -v mvn)" (selected actual lines)
2026-12-17T21:28:51.1092642Z ##[group]Run sh tooling/verify-reproducible.sh "$(command -v mvn)"
2026-12-17T21:28:52.3322304Z [INFO] Compiling 126 source files with javac [debug release 21] to target/classes
2026-12-17T21:28:53.8905000Z [INFO] Compiling 49 source files with javac [debug release 21] to target/test-classes
2026-12-17T21:28:55.7397188Z 39 checks passed
2026-12-17T21:28:56.0555448Z 39 checks passed
2026-12-17T21:28:56.1247523Z 39 checks passed
2026-12-17T21:28:56.1866296Z PASS 64 same-version competitions have one matched outcome and one stale 1/2 outcome
2026-12-17T21:28:56.1867021Z PASS stale batch publishes no prefix and winner snapshot is coherent
2026-12-17T21:28:56.1867672Z PASS explicit reread and recomputation restores intended count 3 at version 3
2026-12-17T21:28:56.1868819Z PASS 256 paired commits and 512 coherent version/payload reader snapshots
2026-12-17T21:28:56.1869396Z PASS final version and paired values equal 257
2026-12-17T21:28:56.1869868Z PASS legacy insert overflow fails before mutation
2026-12-17T21:28:56.1870386Z PASS legacy update overflow fails before mutation
2026-12-17T21:28:56.1870849Z PASS batch overflow fails before publication
2026-12-17T21:28:56.1875328Z 39 checks passed
2026-12-17T21:28:56.2125877Z [INFO] Tests run: 47, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.714 s -- in com.atsj.survey.build.PackagedRegressionTest
2026-12-17T21:28:56.2156238Z [INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.011 s -- in com.atsj.survey.build.AcceptedSurveyJUnitTest
2026-12-17T21:28:56.2311621Z [INFO] Tests run: 49, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:28:56.4605682Z [INFO] BUILD SUCCESS
2026-12-17T21:28:56.4923592Z First build SHA-256:  05c3389fbe72b5ebdce12bf3656285ec18bdeb349b240b58fa7f4dea9d8c10b6
2026-12-17T21:28:56.4924131Z Second build SHA-256: 05c3389fbe72b5ebdce12bf3656285ec18bdeb349b240b58fa7f4dea9d8c10b6
2026-12-17T21:28:56.4930678Z Byte-identical archives from two clean builds (same toolchain)
Exit code: 0
```

[Day 62 hosted CI](https://github.com/sabareeshrao/ATSJ/actions/runs/50161805646). 39 new named checks (bounded repeated assertions not counted individually); 55 Make mains / 1,813 checks; 49 JUnit cases (47 bridged and two native); exact 229 production classes; clean hosted offline repeat byte-identical. One in-process store lifetime only; no proof of every schedule, distributed/durable guarantees or learner mastery.
