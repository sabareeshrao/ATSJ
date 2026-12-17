# Day 066 — Actual reference execution

Local Linux/OpenJDK 21 compiler module (no javac launcher/--release metadata), GNU Make and independently available JUnit console 1.11.4. Commands run from career/project. [Full Make regression](evidence/full-make-regression.log) and [complete local strict/JUnit output](evidence/local-strict-summary.log) retained. Baseline uses the Day 65 packaged JAR; it is a new acceptance gap, not a retroactive defect in the documented fixed default.

## D066-A02

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-066/setup/config-acceptance.sh baseline (Day 65 packaged JAR)

$ env -u ATSJ_INTAKE_WORKERS java -Datsj.intake.workers=0 -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=3 version=2
session=LOCAL phase=INTAKE version=2 total=3
[stderr empty]
Exit code: 0
ASSERTION FAILED: expected exit 2
Exit code: 1
```

## D066-A15

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-066/setup/focused-regression.sh
Focused strict compilation: exit 0
PASS absence preserves Day 65 default of two
PASS both sources accept worker count 1
PASS both sources accept worker count 2
PASS both sources accept worker count 3
PASS both sources accept worker count 4
PASS property overrides valid environment
PASS unselected environment does not block property
PASS invalid property never falls back: 
PASS invalid environment never falls back: 
PASS invalid property never falls back:  
PASS invalid environment never falls back:  
PASS invalid property never falls back: 0
PASS invalid environment never falls back: 0
PASS invalid property never falls back: 5
PASS invalid environment never falls back: 5
PASS invalid property never falls back: -1
PASS invalid environment never falls back: -1
PASS invalid property never falls back: +2
PASS invalid environment never falls back: +2
PASS invalid property never falls back: 02
PASS invalid environment never falls back: 02
PASS invalid property never falls back: 2 
PASS invalid environment never falls back: 2 
PASS invalid property never falls back: 2\n
PASS invalid environment never falls back: 2\n
PASS invalid property never falls back: ٢
PASS invalid environment never falls back: ٢
PASS invalid property never falls back: 2147483648
PASS invalid environment never falls back: 2147483648
PASS direct construction enforces minimum
PASS direct construction enforces maximum
PASS record value semantics
PASS new local session starts empty
PASS seed uses the session-owned store
PASS second local session is independent
PASS same session maintains coherent version and survey state
PASS explicit supplied port remains owned by caller
PASS only explicitly sharing a port shares state
PASS configured composition preserves ordered result for workers=1
PASS configured composition preserves ordered result for workers=2
PASS configured composition preserves ordered result for workers=3
PASS configured composition preserves ordered result for workers=4
PASS composition rejects missing port
PASS configuration failure returns exact stable error without echoing supplied text
PASS invalid configuration never invokes composition or writes
PASS invalid configuration wins before attempted absent-file read
PASS usage validation precedes configuration resolution
PASS valid property reaches composition exactly once
PASS configured CLI keeps receipt and state semantics
PASS programming failure is not misclassified as config error
50 checks passed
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

## D066-A17

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh packaged/verify-registry.sh
Packaged regression registry parity: 51 entry points
Historical Make entry points: 8
Exit code: 0
```

## D066-A18

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-060/setup/local-strict-check.sh /tmp/atsj-maven/junit/junit-platform-console-standalone-1.11.4.jar (selected actual summary; full log archived)
Compiling 132 packaged production sources
Compiling 51 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=59; assertion-reporting mains=58; checks=1977
Strict JUnit test compilation: exit 0 (no warnings)
[        53 tests found           ]
[        53 tests successful      ]
[         0 tests failed          ]
Exit code: 0
```

## D066-A19

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-059/setup/verify-make-archive.sh
Artifact exists and is nonempty
com/atsj/survey/cli/ManifestImportDemo.class
Main-Class: com.atsj.survey.cli.ManifestImportDemo
Exact production class set: 252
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

## D066-A21

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ sh ../day-066/setup/config-acceptance.sh

$ env -u ATSJ_INTAKE_WORKERS java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=3 version=2
session=LOCAL phase=INTAKE version=2 total=3
[stderr empty]
Exit code: 0
session=LOCAL phase=INTAKE version=2 total=3

$ env ATSJ_INTAKE_WORKERS=1 java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=3 version=2
session=LOCAL phase=INTAKE version=2 total=3
[stderr empty]
Exit code: 0
session=LOCAL phase=INTAKE version=2 total=3
Environment worker=1 output identical to default (cmp exit 0)

$ env -u ATSJ_INTAKE_WORKERS java -Datsj.intake.workers=4 -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=3 version=2
session=LOCAL phase=INTAKE version=2 total=3
[stderr empty]
Exit code: 0
session=LOCAL phase=INTAKE version=2 total=3
Property worker=4 output identical to default (cmp exit 0)

$ env ATSJ_INTAKE_WORKERS=invalid java -Datsj.intake.workers=3 -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
session=LOCAL phase=SEED version=1 total=1
phase=INTAKE status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=3 version=2
session=LOCAL phase=INTAKE version=2 total=3
[stderr empty]
Exit code: 0
session=LOCAL phase=INTAKE version=2 total=3
Explicit property overrides invalid lower-priority environment (cmp exit 0)

$ env -u ATSJ_INTAKE_WORKERS java -Datsj.intake.workers=0 -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
[stdout empty]
[stderr]
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS
Exit code: 2
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS

$ env ATSJ_INTAKE_WORKERS=2 java -Datsj.intake.workers=0 -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
[stdout empty]
[stderr]
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS
Exit code: 2
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS

$ env ATSJ_INTAKE_WORKERS=invalid java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
[stdout empty]
[stderr]
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS
Exit code: 2
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS

$ env ATSJ_INTAKE_WORKERS=4 java -Datsj.intake.workers= -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
[stdout empty]
[stderr]
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS
Exit code: 2
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS

$ env ATSJ_INTAKE_WORKERS= java -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
[stdout empty]
[stderr]
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS
Exit code: 2
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS

$ env -u ATSJ_INTAKE_WORKERS java -Datsj.intake.workers=5 -cp /workspace/scratch/aeeea8ee3c4c/ATSJ/career/project/build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
[stdout empty]
[stderr]
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS
Exit code: 2
status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS
All ten startup configuration process cases passed.
Exit code: 0
```

## D066-A22

Platform: Linux / OpenJDK 21 compiler module / GNU Make / POSIX shell

```text
$ env -u ATSJ_INTAKE_WORKERS sh ../day-065/setup/operator-acceptance.sh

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

50 new named checks; 59 Make mains / 1,977 checks; 53 local JUnit cases (51 bridged and two native); exact 252 production classes; 10 isolated startup and 12 prior operator process invocations passed. Hosted full JDK 21/Maven clean/reproducibility and Pages deployment not yet verified for Day 66. No manual browser, Windows/IDE execution, measured worker throughput or learner mastery claim.
