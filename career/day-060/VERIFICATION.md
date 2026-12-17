# Day 060 — Actual reference execution

Local Linux/OpenJDK 21 compiler module (no javac launcher/--release metadata); hosted full Temurin JDK 21, pinned Maven 3.9.9. Commands run from career/project. Hosted evidence comes from the actual workflow jobs, not a local stand-in. See [evidence](evidence/) for selected timestamped CI logs and full local assertion logs.

## D060-A02


Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven

```text
$ GitHub Actions job 154669694640: mvn -B -ntp -C clean verify; Python archive check; java -jar (selected actual log lines)
GitHub Actions run 50157063325, job 154669694640, Day 059 commit 7db789a0ba8ea94202a91a784b27f4162d07fae8
Selected actual log lines (timestamps preserved):
2026-12-17T21:03:45.9447270Z Apache Maven 3.9.15 (98b2cdbfdb5f1ac8781f537ea9acccaed7922349)
2026-12-17T21:03:45.9448671Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:04:15.9342293Z [INFO] Tests run: 47, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:04:16.7463505Z [INFO] BUILD SUCCESS
2026-12-17T21:04:16.8287956Z Exact Maven production class set: 220
2026-12-17T21:04:16.8288651Z Only expected Maven metadata; no JUnit, test, historical or fixture payload
2026-12-17T21:04:16.8289062Z Executable manifest Main-Class verified
2026-12-17T21:04:16.8909435Z Attempted=11 Accepted=4 Rejected=7
2026-12-17T21:04:16.8958472Z Registry size=4 Total images=37
2026-12-17T21:04:18.1782441Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-java@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
Exit code: 0
```

## D060-A03


Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -source 21 -target 21 -encoding UTF-8 -Xlint:all -Werror -d /tmp/atsj-day60-lint $(find packaged/src/main/java -name '*.java' | sort)
packaged/src/main/java/com/atsj/survey/error/SurveyInputException.java:3: warning: [serial] serializable class SurveyInputException has no definition of serialVersionUID
public final class SurveyInputException extends Exception {
             ^
error: warnings found and -Werror specified
packaged/src/main/java/com/atsj/survey/service/RemediationLineage.java:23: warning: [serial] serializable class LineageException has no definition of serialVersionUID
    public static final class LineageException extends IllegalArgumentException {
                        ^
packaged/src/main/java/com/atsj/survey/service/SurveyBatchWritePort.java:25: warning: [serial] serializable class WriteFailure has no definition of serialVersionUID
    final class WriteFailure extends Exception {
          ^
packaged/src/main/java/com/atsj/survey/service/RemediationSnapshotCodec.java:28: warning: [serial] serializable class SnapshotException has no definition of serialVersionUID
    public static final class SnapshotException extends IllegalArgumentException {
                        ^
1 error
4 warnings
Exit code: 1
```

## D060-A06


Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-060/setup/local-strict-check.sh /tmp/atsj-maven/junit/junit-platform-console-standalone-1.11.4.jar
Compiling 125 packaged production sources
Compiling 45 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=53; assertion-reporting mains=52; checks=1759
Strict JUnit test compilation: exit 0 (no warnings)

[JUnit summary; full assertion trace in evidence/local-strict.log]
Test run finished after 877 ms
[         6 containers found      ]
[         0 containers skipped    ]
[         6 containers started    ]
[         0 containers aborted    ]
[         6 containers successful ]
[         0 containers failed     ]
[        47 tests found           ]
[         0 tests skipped         ]
[        47 tests started         ]
[         0 tests aborted         ]
[        47 tests successful      ]
[         0 tests failed          ]
Exit code: 0
```

## D060-A08


Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell / bootstrap exits 1; destination check exits 0

```text
$ printf "corrupt fixture\n" > "$probe/bad.tar.gz"; sh tooling/bootstrap-maven.sh "$probe/bad-install" "$probe/bad.tar.gz"; test ! -e "$probe/bad-install"
apache-maven-3.9.9-bin.tar.gz: FAILED
sha512sum: WARNING: 1 computed checksum did NOT match
No extraction destination created
Exit code: 1
```

## D060-A09


Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh tooling/bootstrap-maven.sh "$probe/good-install" /tmp/atsj-maven/apache-maven-3.9.9-bin.tar.gz
apache-maven-3.9.9-bin.tar.gz: OK
Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
Maven home: /tmp/tmp.BWqJOWs31f/good-install/apache-maven-3.9.9
Java version: 21.0.13.1, vendor: Debian, runtime: /usr/lib/jvm/java-21-openjdk-amd64
Default locale: en, platform encoding: UTF-8
OS name: "linux", version: "6.18.64", arch: "amd64", family: "unix"
Exit code: 0
```

## D060-A13


Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven

```text
$ GitHub Actions job 154676756323: bootstrap + verify-toolchain; registry parity; strict Make; mvn -B -ntp -C clean verify; archive and CLI checks (selected log lines)
GitHub Actions run 50159069508, job 154676756323, quality-code commit 1842119ec8a7b3dce406cbbf80514c18bf57a5b7
Selected actual log lines (timestamps preserved, ANSI formatting removed):
2026-12-17T21:13:52.2704074Z apache-maven-3.9.9-bin.tar.gz: OK
2026-12-17T21:14:01.0025230Z Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
2026-12-17T21:14:01.0027970Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:14:02.8004961Z javac 21.0.13.1
2026-12-17T21:14:02.8005937Z Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
2026-12-17T21:14:02.8007544Z Java version: 21.0.13.1, vendor: Eclipse Adoptium, runtime: /usr/lib/jvm/temurin-21-jdk-amd64
2026-12-17T21:14:02.8051845Z Toolchain accepted: full JDK 21 and Maven 3.9.9
2026-12-17T21:14:02.8288196Z Packaged regression registry parity: 45 entry points
2026-12-17T21:14:02.8332888Z Historical Make entry points: 8
2026-12-17T21:14:02.8435959Z ##[group]Run make package JAVAC_FLAGS='--release 21 -encoding UTF-8 -Xlint:all -Werror'
2026-12-17T21:14:02.8543770Z Compiling 125 packaged production sources
2026-12-17T21:14:08.5324705Z Compiling 45 packaged test sources
2026-12-17T21:14:11.1791080Z Compiling 45 historical sources
2026-12-17T21:14:19.6993899Z All configured test entry points completed successfully.
2026-12-17T21:14:19.9650264Z Packaged build/dist/atsj-manifest.jar
2026-12-17T21:14:19.9699656Z ##[group]Run mvn -B -ntp -C clean verify
2026-12-17T21:14:28.0170742Z [INFO] Compiling 125 source files with javac [debug release 21] to target/classes
2026-12-17T21:14:30.0308575Z [INFO] Compiling 47 source files with javac [debug release 21] to target/test-classes
2026-12-17T21:14:33.9543413Z [INFO] Tests run: 45, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.908 s -- in com.atsj.survey.build.PackagedRegressionTest
2026-12-17T21:14:33.9584308Z [INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.009 s -- in com.atsj.survey.build.AcceptedSurveyJUnitTest
2026-12-17T21:14:34.0008276Z [INFO] Tests run: 47, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:14:35.3473554Z [INFO] BUILD SUCCESS
2026-12-17T21:14:35.4219138Z Exact Maven production class set: 220
2026-12-17T21:14:35.4219862Z Only expected Maven metadata; no JUnit, test, historical or fixture payload
2026-12-17T21:14:35.4220363Z Executable manifest Main-Class verified
2026-12-17T21:14:35.5004103Z Line 2: ACCEPTED
2026-12-17T21:14:35.5004605Z Line 3: ACCEPTED
2026-12-17T21:14:35.5004975Z Line 4: DUPLICATE_ID
2026-12-17T21:14:35.5005367Z Line 5: INVALID_NUMERIC_FIELD
2026-12-17T21:14:35.5005749Z Line 6: INVALID_NUMERIC_FIELD
2026-12-17T21:14:35.5006149Z Line 7: INVALID_COLUMN_COUNT
2026-12-17T21:14:35.5006932Z Line 8: INVALID_COUNT
2026-12-17T21:14:35.5007305Z Line 9: INVALID_LATITUDE
2026-12-17T21:14:35.5007581Z Line 10: INVALID_COLUMN_COUNT
2026-12-17T21:14:35.5007849Z Line 11: ACCEPTED
2026-12-17T21:14:35.5008212Z Line 12: ACCEPTED
2026-12-17T21:14:35.5080156Z Attempted=11 Accepted=4 Rejected=7
2026-12-17T21:14:35.5121329Z Registry size=4 Total images=37
Exit code: 0
```

## D060-A14


Platform: GitHub Actions hosted Linux / Temurin full JDK 21 / Maven

```text
$ GitHub Actions job 154676756323: sh tooling/verify-reproducible.sh "$(command -v mvn)" (selected log lines)
GitHub Actions run 50159069508, job 154676756323, quality-code commit 1842119ec8a7b3dce406cbbf80514c18bf57a5b7
Selected actual log lines (timestamps preserved, ANSI formatting removed):
2026-12-17T21:14:35.5295792Z ##[group]Run sh tooling/verify-reproducible.sh "$(command -v mvn)"
2026-12-17T21:14:37.1666510Z [INFO] Compiling 125 source files with javac [debug release 21] to target/classes
2026-12-17T21:14:39.2074045Z [INFO] Compiling 47 source files with javac [debug release 21] to target/test-classes
2026-12-17T21:14:42.1610338Z [INFO] Tests run: 45, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.903 s -- in com.atsj.survey.build.PackagedRegressionTest
2026-12-17T21:14:42.1710240Z [INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.006 s -- in com.atsj.survey.build.AcceptedSurveyJUnitTest
2026-12-17T21:14:42.2056239Z [INFO] Tests run: 47, Failures: 0, Errors: 0, Skipped: 0
2026-12-17T21:14:42.5579777Z [INFO] BUILD SUCCESS
2026-12-17T21:14:42.6092455Z First build SHA-256:  d5c3b105817a2228b9e5229b5206df44d137f177610cfa1a67bd5ebf2e0cf5c8
2026-12-17T21:14:42.6093410Z Second build SHA-256: d5c3b105817a2228b9e5229b5206df44d137f177610cfa1a67bd5ebf2e0cf5c8
2026-12-17T21:14:42.6101495Z Byte-identical archives from two clean builds (same toolchain)
Exit code: 0
```

[Day 59 CI run](https://github.com/sabareeshrao/ATSJ/actions/runs/50157063325) · [Day 60 Java CI run](https://github.com/sabareeshrao/ATSJ/actions/runs/50159069508). The full JDK checks and repeat archive verification passed on the Day 60 code commit. JUnit 47 passing cases include 45 pre-existing mains and two native tests; Make reports 53 mains and 1,759 checks, not additional new assertions. 220 exact production classes. No production readiness, code coverage or learner mastery claim.
