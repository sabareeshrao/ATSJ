# Day 065 — Actual reference execution

Local Linux/OpenJDK 21 compiler module (no javac launcher/--release metadata), GNU Make and independently available JUnit console 1.11.4. Commands run from career/project. Exact failures and corrections captured; [full initial Make failure](evidence/initial-make.log), [full strict Make](evidence/full-make-regression.log), [complete local strict and JUnit](evidence/local-strict-summary.log). The direct adapter fault test is injected, not an actual external infrastructure outage.

## D065-A14

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-065/setup/focused-regression.sh (initial test source)
packaged/src/test/java/com/atsj/survey/cli/VersionedManifestOperatorTest.java:37: error: HEADER is not public in ManifestImporter; cannot be accessed from outside package
        Files.writeString(file, ManifestImporter.HEADER + "\n" + String.join("\n", rows));
                                                ^
packaged/src/test/java/com/atsj/survey/cli/VersionedManifestOperatorTest.java:117: error: constructor WriteFailure in class WriteFailure cannot be applied to given types;
                if (calls[0] == 2) throw new WriteFailure("ACK_LOST");
                                         ^
  required: String,Throwable
  found:    String
  reason: actual and formal argument lists differ in length
packaged/src/test/java/com/atsj/survey/cli/VersionedManifestOperatorTest.java:128: error: incompatible types: String cannot be converted to Throwable
        check(VersionedManifestOperator.exitCode(new FileRejected(new SurveyInputException("BAD", "bad"))) == 3,
                                                                                                  ^
Note: Some messages have been simplified; recompile with -Xdiags:verbose to get full output
3 errors
Exit code: 1
```
Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-065/setup/focused-regression.sh (first fixture-header correction)
Focused strict compilation: exit 0
Exception in thread "main" java.lang.AssertionError: applied returns 0 and no stderr
	at com.atsj.survey.cli.VersionedManifestOperatorTest.check(VersionedManifestOperatorTest.java:21)
	at com.atsj.survey.cli.VersionedManifestOperatorTest.localCases(VersionedManifestOperatorTest.java:45)
	at com.atsj.survey.cli.VersionedManifestOperatorTest.main(VersionedManifestOperatorTest.java:134)
Exit code: 1
```

## D065-A15

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-065/setup/focused-regression.sh (corrected source)
Focused strict compilation: exit 0
PASS applied returns 0 and no stderr
PASS exact same-session applied receipts and coherent state
PASS stale exits 4 without publication
PASS matched empty returns 0 without advancing token
PASS empty conditional file still checks stale token
PASS late duplicate rejects all rows
PASS invalid physical row precedes stale
PASS file rejection returns 3
PASS read failure returns 5; seed remains local
PASS failed seed short-circuits intake
PASS empty seed leaves initial version zero
PASS maximum signed long accepted as token
PASS invalid version rejected before seed: [-1]
PASS invalid version rejected before seed: [+1]
PASS invalid version rejected before seed: [01]
PASS invalid version rejected before seed: [ 1]
PASS invalid version rejected before seed: [1.0]
PASS invalid version rejected before seed: [9223372036854775808]
PASS invalid version rejected before seed: []
PASS wrong arity returns usage
PASS invalid path rejected before seed
PASS usage failures never publish
PASS interruption retains flag and exits 130 without publishing
PASS uncertain exit 6 suppresses inferred state
PASS lost acknowledgement after real commit is never retried
PASS worker failure maps to infrastructure exit 5
PASS file rejection maps to validation exit 3
27 checks passed
Exit code: 0
```

## D065-A16

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-060/setup/local-strict-check.sh /tmp/atsj-maven/junit/junit-platform-console-standalone-1.11.4.jar (initial registry; final lines)
PASS equal versions cannot be stale
PASS temporary manifest removed
52 checks passed
=== com.atsj.survey.cli.VersionedManifestOperatorTest ===
Error: Could not find or load main class com.atsj.survey.cli.VersionedManifestOperatorTest
Caused by: java.lang.ClassNotFoundException: com.atsj.survey.cli.VersionedManifestOperatorTest
make: *** [Makefile:34: test-packaged] Error 1
Exit code: 2
```

## D065-A18

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh packaged/verify-registry.sh
Packaged regression registry parity: 50 entry points
Historical Make entry points: 8
Exit code: 0
```

## D065-A19

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-060/setup/local-strict-check.sh /tmp/atsj-maven/junit/junit-platform-console-standalone-1.11.4.jar (selected summary; full log archived)
Compiling 130 packaged production sources
Compiling 50 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=58; assertion-reporting mains=57; checks=1927
Strict JUnit test compilation: exit 0 (no warnings)
[        52 tests found           ]
[        52 tests successful      ]
[         0 tests failed          ]
Exit code: 0
```

## D065-A20

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-059/setup/verify-make-archive.sh
Artifact exists and is nonempty
com/atsj/survey/cli/ManifestImportDemo.class
Main-Class: com.atsj.survey.cli.ManifestImportDemo
Exact production class set: 249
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

## D065-A22

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-065/setup/operator-acceptance.sh

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=3 version=2
session=LOCAL phase=INTAKE version=2 total=3
Exit code: 0
session=LOCAL phase=INTAKE version=2 total=3

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 0 intake.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=STALE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN expectedVersion=0 actualVersion=1 action=REFRESH_AND_DECIDE
session=LOCAL phase=INTAKE version=1 total=1
Exit code: 4
session=LOCAL phase=INTAKE version=1 total=1

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 empty.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=1 version=1
session=LOCAL phase=INTAKE version=1 total=1
Exit code: 0
session=LOCAL phase=INTAKE version=1 total=1

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 0 empty.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=STALE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN expectedVersion=0 actualVersion=1 action=REFRESH_AND_DECIDE
session=LOCAL phase=INTAKE version=1 total=1
Exit code: 4

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 duplicate.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=3 reason=ALREADY_REGISTERED id="SUR-A" version=1
session=LOCAL phase=INTAKE version=1 total=1
Exit code: 3
session=LOCAL phase=INTAKE version=1 total=1

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 0 invalid.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=ROW_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=3 code="INVALID_COUNT"
session=LOCAL phase=INTAKE version=1 total=1
Exit code: 3
phase=INTAKE status=ROW_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=3 code="INVALID_COUNT"

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 bad.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=FILE_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code="INVALID_MANIFEST_HEADER"
session=LOCAL phase=INTAKE version=1 total=1
Exit code: 3

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 absent.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=READ_FAILURE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code=FILE_IO_FAILURE
session=LOCAL phase=INTAKE version=1 total=1
Exit code: 5

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator bad.tsv 1 intake.tsv
phase=SEED status=FILE_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code="INVALID_MANIFEST_HEADER"
session=LOCAL phase=SEED version=0 total=0
Exit code: 3

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 9223372036854775808 intake.tsv
[stderr]
status=USAGE_ERROR
usage: VersionedManifestOperator <seed-file> <expected-version> <intake-file>
Exit code: 2

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator empty.tsv 0 intake.tsv
phase=SEED status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=0 version=0
session=LOCAL phase=SEED version=0 total=0
phase=INTAKE status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=2 version=1
session=LOCAL phase=INTAKE version=1 total=2
Exit code: 0
session=LOCAL phase=INTAKE version=1 total=2

$ java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=3 version=2
session=LOCAL phase=INTAKE version=2 total=3
Exit code: 0
session=LOCAL phase=INTAKE version=2 total=3
All 12 isolated JVM invocations passed exit-code and state checks.
Exit code: 0
```

27 new named checks; 58 Make mains / 1,927 checks; 52 local JUnit cases (50 bridged and two native); exact 249 production classes; all 12 isolated JVM invocations passed. Hosted full JDK 21 and Maven clean/reproducibility workflow and Pages deployment are not yet verified for Day 65. No manual browser, Windows/IDE execution or learner mastery claim.
