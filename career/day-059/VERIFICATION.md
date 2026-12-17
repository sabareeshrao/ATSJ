# Day 059 — Actual reference execution

Linux/OpenJDK 21/Maven 3.9.9/GNU Make, commands from career/project. The registry omission is an intentional negative fixture. Maven full lifecycle was not completed locally; the direct connection failed, a temporary fetch route was interrupted in plugin resolution, and the trimmed compiler module rejected --release 21. Console check uses -source 21 -target 21 on actual Java 21. See [evidence](evidence/) for full JUnit, Make and partial Maven logs.

## D059-A02

```text
$ sh ../day-059/setup/verify-toolchain.sh /tmp/atsj-maven
apache-maven-3.9.9-bin.tar.gz: OK
junit-platform-console-standalone-1.11.4.jar: OK
Apache Maven 3.9.9 (8e8579a9e76f7d015ee5ec7bfcdc97d260186937)
Maven home: /tmp/atsj-maven/apache-maven-3.9.9
Java version: 21.0.13.1, vendor: Debian, runtime: /usr/lib/jvm/java-21-openjdk-amd64
Default locale: en, platform encoding: UTF-8
OS name: "linux", version: "6.18.64", arch: "amd64", family: "unix"
Exit code: 0
```

## D059-A08

```text
$ /tmp/atsj-maven/apache-maven-3.9.9/bin/mvn -o -B -ntp validate
[INFO] Scanning for projects...
[INFO] 
[INFO] -----------------------< com.atsj:atsj-manifest >-----------------------
[INFO] Building atsj-manifest 0.59.0
[INFO]   from pom.xml
[INFO] --------------------------------[ jar ]---------------------------------
[INFO] ------------------------------------------------------------------------
[INFO] BUILD SUCCESS
[INFO] ------------------------------------------------------------------------
[INFO] Total time:  0.103 s
[INFO] Finished at: 2026-12-17T14:59:46-06:00
[INFO] ------------------------------------------------------------------------
Exit code: 0
```

## D059-A09

```text
$ /tmp/atsj-maven/apache-maven-3.9.9/bin/mvn -B -ntp -U -Dmaven.wagon.http.connectionTimeout=5000 -Dmaven.wagon.http.readTimeout=5000 clean verify
[INFO] Scanning for projects...
[INFO] 
[INFO] -----------------------< com.atsj:atsj-manifest >-----------------------
[INFO] Building atsj-manifest 0.59.0
[INFO]   from pom.xml
[INFO] --------------------------------[ jar ]---------------------------------
[INFO] ------------------------------------------------------------------------
[INFO] BUILD FAILURE
[INFO] ------------------------------------------------------------------------
[INFO] Total time:  0.404 s
[INFO] Finished at: 2026-12-17T14:58:17-06:00
[INFO] ------------------------------------------------------------------------
[ERROR] Plugin org.apache.maven.plugins:maven-clean-plugin:3.4.0 or one of its dependencies could not be resolved:
[ERROR] 	The following artifacts could not be resolved: org.apache.maven.plugins:maven-clean-plugin:pom:3.4.0 (absent): Could not transfer artifact org.apache.maven.plugins:maven-clean-plugin:pom:3.4.0 from/to central (https://repo.maven.apache.org/maven2): repo.maven.apache.org: Temporary failure in name resolution
[ERROR] -> [Help 1]
[ERROR] 
[ERROR] To see the full stack trace of the errors, re-run Maven with the -e switch.
[ERROR] Re-run Maven using the -X switch to enable full debug logging.
[ERROR] 
[ERROR] For more information about the errors and possible solutions, please read the following articles:
[ERROR] [Help 1] http://cwiki.apache.org/confluence/display/MAVEN/PluginResolutionException
Exit code: 1
```
```text
$ /tmp/atsj-maven/apache-maven-3.9.9/bin/mvn -s /tmp/atsj-maven/mirror-settings.xml -B -ntp -U -C clean verify (interrupted during artifact resolution)
[INFO] Scanning for projects...
[INFO] 
[INFO] -----------------------< com.atsj:atsj-manifest >-----------------------
[INFO] Building atsj-manifest 0.59.0
[INFO]   from pom.xml
[INFO] --------------------------------[ jar ]---------------------------------
Exit code: 130
```

## D059-A12

```text
$ sh ../day-059/setup/run-drift-probe.sh
--- /tmp/tmp.OfnNDFMekG	2026-12-17 14:59:35.827544162 -0600
+++ /tmp/tmp.GoqJAi4QUJ	2026-12-17 14:59:35.815544613 -0600
@@ -42,4 +42,3 @@
 com.atsj.survey.service.RemediationOperatorWorkflowTest
 com.atsj.survey.service.BatchSurveyStoreTest
 com.atsj.survey.service.SurveyBatchIntakeTest
-com.atsj.survey.service.ParallelManifestIntakeTest
REGRESSION_REGISTRY_DRIFT: Maven bridge does not match Make
Exit code: 1
```

## D059-A14

```text
$ sh packaged/verify-registry.sh
Packaged regression registry parity: 45 entry points
Historical Make entry points: 8
Exit code: 0
```

## D059-A18

```text
$ sh -e ../day-059/setup/make-regression.sh
Compiling 125 packaged production sources
Compiling 45 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=53; assertion-reporting mains=52; checks=1759
Exit code: 0
```

## D059-A19

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main --release 21 -encoding UTF-8 -cp "build/packaged/main:build/packaged/test:/tmp/atsj-maven/junit/junit-platform-console-standalone-1.11.4.jar" -d build/day59/junit packaged/src/test/java/com/atsj/survey/build/*.java
error: release version 21 not supported
Usage: javac <options> <source files>
use --help for a list of possible options
Exit code: 2
```
```text
$ sh ../day-059/setup/junit-console.sh /tmp/atsj-maven/junit/junit-platform-console-standalone-1.11.4.jar
Test run finished after 1491 ms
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

## D059-A21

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

JUnit: 47 passed, 45 existing mains and 2 native tests. Make: 53 mains, 1,759 passing checks, 220 exact production classes. Do not double-count existing assertions. Maven model validation succeeded; clean verify and Maven archive acceptance pending. CI configuration written; observed result not yet available. No product/mastery/deployment claim.
