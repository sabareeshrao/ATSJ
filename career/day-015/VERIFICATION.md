# Day 015 — Actual reference execution

Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable). Commands run from career/project. Windows/IDE replay is guided, not live. The first compilation ran with the new interfaces and client but the original Day 14 SurveyRegistry declaration. To reproduce the historical failure independently, place the Day 15 interfaces, report and client alongside SurveyRegistry.java from commit 553441e1faa12217d549ec0b16cf4b349cfe5bae and compile in a separate checkout. Current source is corrected.

## D015-A07

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java
packaged/src/main/java/com/atsj/survey/cli/RegistryInterfaceDemo.java:11: error: incompatible types: SurveyRegistry cannot be converted to SurveyStore
        SurveyStore store = new SurveyRegistry();
                            ^
1 error
Exit code: 1
```

## D015-A09

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.cli.RegistryInterfaceDemo
Empty inventory=0
Registered first=true
Registered second=true
Before correction total=30
Duplicate refused=true
Correction accepted=true
After correction total=32
Stored count=12
Registry size=2
Exit code: 0
```

## D015-A13

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java
(No stdout/stderr)
Exit code: 0
```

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

## D015-A14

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

