# Day 016 — Actual reference execution

Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable). Commands run from career/project. Windows/IDE replay is guided, not live. The first parser probe ran with the initial one-argument split call; to reproduce independently, change only row.split("\t", -1) to row.split("\t") in a separate checkout, compile and run the probe. Current source is corrected. File-level negative responses are expected contract outcomes, not additional defects. Late read failure is simulated by a test-only reader; malformed UTF-8 is an actual temporary file.

## D016-A06

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.service.ManifestParserProbe
Trailing empty longitude code: INVALID_COLUMN_COUNT
Exception in thread "main" java.lang.AssertionError: Expected preserved fifth field; got INVALID_COLUMN_COUNT
	at com.atsj.survey.service.ManifestParserProbe.main(ManifestParserProbe.java:14)
Caused by: com.atsj.survey.error.SurveyInputException: INVALID_COLUMN_COUNT
	at com.atsj.survey.service.ManifestRowParser.parse(ManifestRowParser.java:11)
	at com.atsj.survey.service.ManifestParserProbe.main(ManifestParserProbe.java:9)
Exit code: 1
```

## D016-A14

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.service.ManifestParserProbe
Trailing empty longitude code: INVALID_NUMERIC_FIELD
Numeric cause preserved: true
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/mixed.tsv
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

```text
$ java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/header-only.tsv
Attempted=0 Accepted=0 Rejected=0
Registry size=0 Total images=0
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/wrong-header.tsv
FILE_HEADER_ERROR: INVALID_MANIFEST_HEADER Registry size=0
Exit code: 2
```

```text
$ java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/missing.tsv
FILE_IO_ERROR: NoSuchFileException Registry size=0
Exit code: 2
```

```text
$ java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo
Usage: ManifestImportDemo <local-manifest.tsv>
Exit code: 2
```

## D016-A18

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.service.ManifestImportTest
PASS ID preserved; numeric whitespace stripped
PASS parser rejects INVALID_NUMERIC_FIELD
PASS parser rejects INVALID_COLUMN_COUNT
PASS parser rejects INVALID_COLUMN_COUNT
PASS parser rejects INVALID_NUMERIC_FIELD
PASS parser rejects INVALID_NUMERIC_FIELD
PASS parser rejects INVALID_ID
PASS parser rejects INVALID_COUNT
PASS parser rejects INVALID_BYTES
PASS parser rejects INVALID_LATITUDE
PASS parser rejects INVALID_LONGITUDE
PASS mixed summary counts
PASS physical line numbers include header
PASS duplicate row rejected
PASS trailing field correctly classified
PASS blank physical row rejected
PASS duplicate never overwrites accepted value
PASS accepted records retain input order
PASS UTF-8 ID decoded
PASS inventory includes accepted records only
PASS immutable outcome list
PASS repeat import is insert-only
PASS header-only manifest
PASS bad header fails before writes
PASS empty file must have header
PASS missing file propagates IOException without writes
PASS invalid UTF-8 propagates file-level IOException
PASS null path rejected
PASS null dependency rejected
PASS late read failure propagates
PASS successful earlier write remains after I/O failure
PASS borrowed reader not closed by importer
PASS try-with-resources owner closes reader after failure
33 checks passed
Exit code: 0
```

## D016-A19

```text
$ java -cp packaged/out com.atsj.survey.service.SurveyInterfaceTest
PASS empty store through interface
PASS empty inventory reports zero
PASS register through interface
PASS exact ID lookup through interface
PASS real inventory sum
PASS interface preserves insert-only rule
PASS interface accepts existing correction
PASS existing report reads fresh snapshot after update
PASS updated value and same size
PASS old snapshot retains old value
PASS first-registration order retained
PASS missing correction does not insert
PASS rejected change leaves inventory intact
PASS constructor does not read data
PASS report accepts a different snapshot implementation
PASS one snapshot per report invocation
PASS second invocation takes a fresh snapshot
PASS empty read-only source
PASS long total avoids int overflow
PASS null dependency rejected
20 checks passed
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest
PASS register still refuses duplicate
PASS duplicate retains original reference
PASS explicit existing update succeeds
PASS replacement stored by exact ID
PASS update maintains size
PASS update preserves insertion order
PASS old snapshot keeps old value
PASS missing update refused
PASS missing update does not insert
PASS case-sensitive update
PASS null replacement rejected
PASS distinct references equal by value
PASS reflexive
PASS symmetric
PASS transitive
PASS consistent immutable comparison
PASS not equal to null
PASS not equal to another type
PASS same ID with changed metadata is unequal
PASS ID participates in equality
PASS count participates in equality
PASS bytes participate in equality
PASS latitude participates in equality
PASS longitude participates in equality
PASS signed zero is distinct
PASS equal values have equal hashes
PASS hash stable for immutable value
PASS HashSet deduplicates equal values
PASS HashSet keeps changed metadata
PASS HashMap finds equal value key
PASS different metadata is a different value key
PASS registry identity remains ID based
32 checks passed
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.service.SurveyRegistryTest
PASS empty registry
PASS first registration
PASS second registration
PASS duplicate refused by ID value
PASS duplicate leaves size unchanged
PASS original reference retained
PASS original metadata retained
PASS missing valid ID
PASS case-sensitive lookup
PASS no silent trimming
PASS separate registry instance
PASS null survey rejected
PASS invalid lookup ID: null
PASS invalid lookup ID: 
PASS invalid lookup ID:  
PASS insertion order not sorted
PASS registration after rejected inputs
PASS snapshot independent of later additions
PASS new snapshot includes third survey
PASS snapshot mutation refused
PASS failed mutation leaves state unchanged
21 checks passed
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.service.RoutingServiceTest
PASS manual review
PASS import bulk
PASS partner check
PASS import 99 normal
PASS import 100 high
PASS partner normal
PASS manual normal
PASS survey identity
PASS internal policy accessible in service package
PASS missing submission
PASS invalid record rejected before routing
11 checks passed
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest
PASS survey identity
PASS import route
PASS inclusive threshold
PASS manual route
PASS partner route
PASS UNKNOWN_SOURCE
PASS parser cause retained
PASS original enum cause retained
PASS INVALID_SOURCE
PASS INVALID_SOURCE
PASS MISSING_RECORD
PASS INVALID_ID
PASS INVALID_COUNT
PASS no invented cause for status rejection
PASS INVALID_BYTES
PASS INVALID_LATITUDE
PASS INVALID_LONGITUDE
PASS UNKNOWN_SOURCE
PASS valid request after rejection
19 checks passed
Exit code: 0
```

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out AcceptedSurveyTest
PASS all accessor values
PASS fractional average
PASS MISSING_RECORD
PASS INVALID_ID
PASS INVALID_COUNT
PASS INVALID_BYTES
PASS INVALID_LATITUDE
PASS INVALID_LONGITUDE
PASS compact array and order
PASS empty import
PASS all invalid import
PASS null import contract
12 checks passed
Exit code: 0
```

```text
$ java -cp out BatchSubmissionTest
PASS zero arguments
PASS one argument default
PASS multiple arguments
PASS array order
PASS explicit source
PASS input unchanged
PASS coordinate preserved
PASS INVALID_SOURCE
PASS INVALID_SOURCE
PASS MISSING_ARRAY
PASS MISSING_RECORD
PASS INVALID_LATITUDE
12 checks passed
Exit code: 0
```

```text
$ java -cp out FullSurveyBatchTest
PASS valid record
PASS invalid latitude
PASS missing record
PASS blank ID
PASS null ID
PASS mixed totals
PASS first invalid index
PASS empty batch
PASS all valid
PASS null array contract
10 checks passed
Exit code: 0
```

```text
$ java -cp out RoutePolicyTest
PASS manual route
PASS import route
PASS partner route
PASS statement parity MANUAL
PASS statement parity IMPORT
PASS statement parity PARTNER
PASS import below threshold
PASS import at threshold
PASS partner not import
PASS null route rejected
PASS invalid count rejected
PASS external parser preserved
12 checks passed
Exit code: 0
```

```text
$ java -cp out SubmissionTest
PASS constructor default
PASS constructor explicit
PASS overload defaults agree
PASS explicit source preserved
PASS coordinate preserved
PASS fractional average
PASS INVALID_SOURCE
PASS INVALID_SOURCE
PASS missing accepted survey
PASS INVALID_LATITUDE
10 checks passed
Exit code: 0
```

```text
$ java -cp out SurveyBatchTest
PASS mixed accepted
PASS mixed rejected
PASS empty accepted
PASS empty rejected
PASS all invalid accepted
PASS all invalid rejected
PASS first invalid
PASS all valid
PASS empty search
9 checks passed
Exit code: 0
```

```text
$ java -cp out SurveyValidationTest
PASS normal -> VALID
PASS zero count -> INVALID_COUNT
PASS negative count -> INVALID_COUNT
PASS negative bytes -> INVALID_BYTES
PASS lower boundaries -> VALID
PASS upper boundaries -> VALID
PASS latitude outside -> INVALID_LATITUDE
PASS longitude outside -> INVALID_LONGITUDE
PASS NaN latitude -> INVALID_LATITUDE
PASS infinite longitude -> INVALID_LONGITUDE
PASS fractional average and zero count guard
12 checks passed
Exit code: 0
```

```text
$ java -cp out TypedSubmissionTest
PASS three categories
PASS enum identity
PASS display label
PASS default
PASS order and typed source
PASS metadata preserved
PASS external partner
PASS empty batch
PASS UNKNOWN_SOURCE
PASS UNKNOWN_SOURCE
PASS INVALID_SOURCE
PASS INVALID_SOURCE
PASS MISSING_ARRAY
PASS MISSING_RECORD
PASS INVALID_LATITUDE
PASS typed null source
PASS legacy contract unchanged
17 checks passed
Exit code: 0
```

