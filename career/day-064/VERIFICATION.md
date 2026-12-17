# Day 064 — Actual reference execution

Local Linux/OpenJDK 21 compiler module (no javac launcher/--release metadata); hosted full Temurin JDK 21, pinned Maven 3.9.9. Commands run from career/project. The negative probe uses original Day 63 API with a deliberately unsafe consumer; it is not a claim of defect in that API. See [evidence](evidence/) for actual logs.

## D064-A03

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-064/setup/focused-regression.sh baseline (Day 63 API, intentionally unsafe consumer)
Focused strict compilation: exit 0
Actual adapter result before lost acknowledgement: Applied[inserted=1, replaced=0, total=1]
Unsafe consumer caught ACK_LOST; reports rejection
Reported committed=0; actual registry size=1
Exception in thread "main" java.lang.AssertionError: FALSE_REJECTION: missing acknowledgement is not proof of rollback
	at com.atsj.survey.service.FalseRejectionProbe.main(FalseRejectionProbe.java:30)
Exit code: 1
```

## D064-A20

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-064/setup/focused-regression.sh fixed (corrected receipt facade)
Focused strict compilation: exit 0
PASS legacy header-only carries no store result or version
PASS known zero committed inserts
PASS legacy header-only total unknown
PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN version=UNKNOWN
PASS conditional header-only carries actual result and version
PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=0 version=0
PASS conditional applied counts and version preserved
PASS exact committed inserts and registry total
PASS exact receipt: status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=2 version=1
PASS legacy applied preserves counts without imputing version
PASS exact receipt: status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=3 version=UNKNOWN
PASS command index maps to physical line 3, original typed rejection retained
PASS known zero committed inserts
PASS business rejection has no prefix and no invented total
PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=3 reason=ALREADY_REGISTERED id="SUR-A" version=2
PASS legacy business rejection has physical line but no version
PASS stale expected and actual retained
PASS known zero committed inserts
PASS exact receipt: status=STALE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN expectedVersion=1 actualVersion=2 action=REFRESH_AND_DECIDE
PASS physical row validation wins before stale
PASS known zero committed inserts
PASS invalid file row publishes no prefix; total absent
PASS exact receipt: status=ROW_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=3 code="INVALID_COUNT"
PASS stale empty remains conflict, not empty success
PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=3 version=2
PASS file contract rejection preserves cause
PASS exact receipt: status=FILE_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code="INVALID_MANIFEST_HEADER"
PASS malformed UTF-8 classified as input rather than read outage
PASS exact receipt: status=FILE_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code="INVALID_UTF8"
PASS reader bound preserved as file rejection
PASS file I/O outage distinct from invalid input
PASS exact receipt: status=READ_FAILURE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code=FILE_IO_FAILURE
PASS worker cause preserved without false row rejection
PASS exact receipt: status=WORKER_FAILURE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code=WORKER_EXECUTION_FAILURE
PASS invalid files and failed worker never contact writer
PASS capability/configuration failure propagates
PASS caller contract error propagates
PASS conditional write exception identity retained
PASS uncertain acknowledgement makes counts absent, not zero
PASS real committed row survives lost acknowledgement, no retry
PASS exact receipt: status=WRITE_UNCERTAIN publication=UNKNOWN committedInserts=UNKNOWN registryTotal=UNKNOWN action=RECONCILE_BEFORE_RETRY
PASS legacy write uncertainty classified consistently without retry
PASS before-commit exception also unknown to caller
PASS caller interruption propagates, worker terminates, no publication
PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=257 reason=REPEATED_BATCH_ID id="one \"quoted\" \\ path\u001b\u2028\u000a" version=UNKNOWN
PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=257 reason=REPEATED_BATCH_ID id="one \"quoted\" \\ path\u001b\u2028\u000a" version=UNKNOWN
PASS control and separator escaping prevents extra log lines
PASS insert-only receipt rejects impossible replacement count
PASS out-of-bound command index rejected
PASS empty receipt cannot invent version
PASS equal versions cannot be stale
PASS temporary manifest removed
52 checks passed
Exit code: 0
```

## D064-A22

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh packaged/verify-registry.sh
Packaged regression registry parity: 49 entry points
Historical Make entry points: 8
Exit code: 0
```

## D064-A23

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-060/setup/local-strict-check.sh /tmp/atsj-maven/junit/junit-platform-console-standalone-1.11.4.jar
Compiling 129 packaged production sources
Compiling 49 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=57; assertion-reporting mains=56; checks=1900
Strict JUnit test compilation: exit 0 (no warnings)

[Selected JUnit summary; full assertion trace in local-strict.log]
Test run finished after 838 ms
[         6 containers found      ]
[         0 containers skipped    ]
[         6 containers started    ]
[         0 containers aborted    ]
[         6 containers successful ]
[         0 containers failed     ]
[        51 tests found           ]
[         0 tests skipped         ]
[        51 tests started         ]
[         0 tests aborted         ]
[        51 tests successful      ]
[         0 tests failed          ]
Exit code: 0
```

## D064-A24

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-059/setup/verify-make-archive.sh
Artifact exists and is nonempty
com/atsj/survey/cli/ManifestImportDemo.class
Main-Class: com.atsj.survey.cli.ManifestImportDemo
Exact production class set: 247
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

## D064-A25

Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven 3.9.9

```text
$ GitHub Actions job 154694262342: strict Make, pinned Maven clean verify and archive CLI (selected actual lines)
2026-12-17T21:39:45.1806622Z Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
2026-12-17T21:39:45.1808640Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:39:45.6918838Z Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
2026-12-17T21:39:45.6920045Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:39:45.6968453Z Toolchain accepted: full JDK 21 and Maven 3.9.9
2026-12-17T21:39:45.9551775Z Packaged regression registry parity: 49 entry points
2026-12-17T21:39:45.9599473Z Historical Make entry points: 8
2026-12-17T21:39:45.9639981Z ##[group]Run make package JAVAC_FLAGS='--release 21 -encoding UTF-8 -Xlint:all -Werror'
2026-12-17T21:39:45.9769902Z Compiling 129 packaged production sources
2026-12-17T21:39:49.0279763Z Compiling 49 packaged test sources
2026-12-17T21:39:51.3733234Z Compiling 45 historical sources
2026-12-17T21:39:55.9488682Z PASS Malformed UTF-8 rejected
2026-12-17T21:39:56.1916343Z PASS Malformed UTF-8 rejected (UTF8)
2026-12-17T21:39:58.5199501Z PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN version=UNKNOWN
2026-12-17T21:39:58.5318771Z PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=0 version=0
2026-12-17T21:39:58.5406676Z PASS exact receipt: status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=2 version=1
2026-12-17T21:39:58.5415991Z PASS exact receipt: status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=3 version=UNKNOWN
2026-12-17T21:39:58.5487044Z PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=3 reason=ALREADY_REGISTERED id="SUR-A" version=2
2026-12-17T21:39:58.5555661Z PASS exact receipt: status=STALE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN expectedVersion=1 actualVersion=2 action=REFRESH_AND_DECIDE
2026-12-17T21:39:58.5594545Z PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=3 version=2
2026-12-17T21:39:58.5611738Z PASS malformed UTF-8 classified as input rather than read outage
2026-12-17T21:39:58.5652333Z PASS conditional write exception identity retained
2026-12-17T21:39:58.5653257Z PASS uncertain acknowledgement makes counts absent, not zero
2026-12-17T21:39:58.5653980Z PASS real committed row survives lost acknowledgement, no retry
2026-12-17T21:39:58.5655038Z PASS exact receipt: status=WRITE_UNCERTAIN publication=UNKNOWN committedInserts=UNKNOWN registryTotal=UNKNOWN action=RECONCILE_BEFORE_RETRY
2026-12-17T21:39:58.5666852Z PASS before-commit exception also unknown to caller
2026-12-17T21:39:58.5690011Z PASS caller interruption propagates, worker terminates, no publication
2026-12-17T21:39:58.5711839Z PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=257 reason=REPEATED_BATCH_ID id="one \"quoted\" \\ path\u001b\u2028\u000a" version=UNKNOWN
2026-12-17T21:39:58.5713345Z PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=257 reason=REPEATED_BATCH_ID id="one \"quoted\" \\ path\u001b\u2028\u000a" version=UNKNOWN
2026-12-17T21:39:58.5716502Z PASS control and separator escaping prevents extra log lines
2026-12-17T21:39:58.5734063Z 52 checks passed
2026-12-17T21:39:58.9086384Z All configured test entry points completed successfully.
2026-12-17T21:39:59.1265328Z Packaged build/dist/atsj-manifest.jar
2026-12-17T21:39:59.1299753Z ##[group]Run mvn -B -ntp -C clean verify
2026-12-17T21:40:00.4749560Z [INFO] Compiling 129 source files with javac [debug release 21] to target/classes
2026-12-17T21:40:02.2896542Z [INFO] Compiling 51 source files with javac [debug release 21] to target/test-classes
2026-12-17T21:40:04.4523677Z [INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.037 s -- in com.atsj.survey.build.AcceptedSurveyJUnitTest
2026-12-17T21:40:05.1498093Z PASS Malformed UTF-8 rejected
2026-12-17T21:40:05.2554603Z PASS Malformed UTF-8 rejected (UTF8)
2026-12-17T21:40:06.2568965Z PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN version=UNKNOWN
2026-12-17T21:40:06.2570397Z PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=0 version=0
2026-12-17T21:40:06.2571702Z PASS exact receipt: status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=2 version=1
2026-12-17T21:40:06.3568444Z PASS exact receipt: status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=3 version=UNKNOWN
2026-12-17T21:40:06.3570192Z PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=3 reason=ALREADY_REGISTERED id="SUR-A" version=2
2026-12-17T21:40:06.3572053Z PASS exact receipt: status=STALE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN expectedVersion=1 actualVersion=2 action=REFRESH_AND_DECIDE
2026-12-17T21:40:06.3574574Z PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=3 version=2
2026-12-17T21:40:06.3576032Z PASS malformed UTF-8 classified as input rather than read outage
2026-12-17T21:40:06.4149253Z PASS conditional write exception identity retained
2026-12-17T21:40:06.4151547Z PASS uncertain acknowledgement makes counts absent, not zero
2026-12-17T21:40:06.4152647Z PASS real committed row survives lost acknowledgement, no retry
2026-12-17T21:40:06.4155505Z PASS exact receipt: status=WRITE_UNCERTAIN publication=UNKNOWN committedInserts=UNKNOWN registryTotal=UNKNOWN action=RECONCILE_BEFORE_RETRY
2026-12-17T21:40:06.4158563Z PASS before-commit exception also unknown to caller
2026-12-17T21:40:06.4159377Z PASS caller interruption propagates, worker terminates, no publication
2026-12-17T21:40:06.4161019Z PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=257 reason=REPEATED_BATCH_ID id="one \"quoted\" \\ path\u001b\u2028\u000a" version=UNKNOWN
2026-12-17T21:40:06.4163086Z PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=257 reason=REPEATED_BATCH_ID id="one \"quoted\" \\ path\u001b\u2028\u000a" version=UNKNOWN
2026-12-17T21:40:06.4164647Z PASS control and separator escaping prevents extra log lines
2026-12-17T21:40:06.4170965Z 52 checks passed
2026-12-17T21:40:06.4315614Z [INFO] Tests run: 49, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 1.983 s -- in com.atsj.survey.build.PackagedRegressionTest
2026-12-17T21:40:06.4630442Z [INFO] Tests run: 51, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:40:06.8668412Z [INFO] BUILD SUCCESS
2026-12-17T21:40:06.9405899Z Exact Maven production class set: 247
2026-12-17T21:40:06.9406446Z Only expected Maven metadata; no JUnit, test, historical or fixture payload
2026-12-17T21:40:06.9406983Z Executable manifest Main-Class verified
2026-12-17T21:40:07.0113008Z Attempted=11 Accepted=4 Rejected=7
2026-12-17T21:40:07.0161274Z Registry size=4 Total images=37
Exit code: 0
```

## D064-A26

Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven 3.9.9

```text
$ GitHub Actions job 154694262342: sh tooling/verify-reproducible.sh "$(command -v mvn)" (selected actual lines)
2026-12-17T21:40:07.0243672Z ##[group]Run sh tooling/verify-reproducible.sh "$(command -v mvn)"
2026-12-17T21:40:08.3533217Z [INFO] Compiling 129 source files with javac [debug release 21] to target/classes
2026-12-17T21:40:10.2301542Z [INFO] Compiling 51 source files with javac [debug release 21] to target/test-classes
2026-12-17T21:40:12.0529253Z [INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.037 s -- in com.atsj.survey.build.AcceptedSurveyJUnitTest
2026-12-17T21:40:12.8312170Z PASS Malformed UTF-8 rejected
2026-12-17T21:40:12.9056419Z PASS Malformed UTF-8 rejected (UTF8)
2026-12-17T21:40:13.3109254Z PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN version=UNKNOWN
2026-12-17T21:40:13.3130003Z PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=0 version=0
2026-12-17T21:40:13.3138180Z PASS exact receipt: status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=2 version=1
2026-12-17T21:40:13.3146614Z PASS exact receipt: status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=3 version=UNKNOWN
2026-12-17T21:40:13.3150217Z PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=3 reason=ALREADY_REGISTERED id="SUR-A" version=2
2026-12-17T21:40:13.3153883Z PASS exact receipt: status=STALE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN expectedVersion=1 actualVersion=2 action=REFRESH_AND_DECIDE
2026-12-17T21:40:13.3159077Z PASS exact receipt: status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=3 version=2
2026-12-17T21:40:13.3162301Z PASS malformed UTF-8 classified as input rather than read outage
2026-12-17T21:40:13.3170646Z PASS conditional write exception identity retained
2026-12-17T21:40:13.3171314Z PASS uncertain acknowledgement makes counts absent, not zero
2026-12-17T21:40:13.3171998Z PASS real committed row survives lost acknowledgement, no retry
2026-12-17T21:40:13.3173011Z PASS exact receipt: status=WRITE_UNCERTAIN publication=UNKNOWN committedInserts=UNKNOWN registryTotal=UNKNOWN action=RECONCILE_BEFORE_RETRY
2026-12-17T21:40:13.3174688Z PASS before-commit exception also unknown to caller
2026-12-17T21:40:13.3175362Z PASS caller interruption propagates, worker terminates, no publication
2026-12-17T21:40:13.3176710Z PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=257 reason=REPEATED_BATCH_ID id="one \"quoted\" \\ path\u001b\u2028\u000a" version=UNKNOWN
2026-12-17T21:40:13.3178782Z PASS exact receipt: status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=257 reason=REPEATED_BATCH_ID id="one \"quoted\" \\ path\u001b\u2028\u000a" version=UNKNOWN
2026-12-17T21:40:13.3180080Z PASS control and separator escaping prevents extra log lines
2026-12-17T21:40:13.3248499Z 52 checks passed
2026-12-17T21:40:13.3314679Z [INFO] Tests run: 49, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 1.276 s -- in com.atsj.survey.build.PackagedRegressionTest
2026-12-17T21:40:13.3548218Z [INFO] Tests run: 51, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:40:13.6289069Z [INFO] BUILD SUCCESS
2026-12-17T21:40:13.6792761Z First build SHA-256:  03515868e164cfd23812cdeb892ffe235b280607e2104d80b78ca4d48a8192be
2026-12-17T21:40:13.6793424Z Second build SHA-256: 03515868e164cfd23812cdeb892ffe235b280607e2104d80b78ca4d48a8192be
2026-12-17T21:40:13.6801839Z Byte-identical archives from two clean builds (same toolchain)
Exit code: 0
```

[Day 64 hosted CI](https://github.com/sabareeshrao/ATSJ/actions/runs/50164010359). 52 new named checks; 57 Make mains / 1,900 checks; 51 JUnit cases (49 bridged and two native); exact 247 production classes; clean hosted offline repeat byte-identical. Receipt publication relies on the application port contract, not durable audit or recovery. Local one-instance scope only. No learner mastery claim.
