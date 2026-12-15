# Day 011 — Actual reference execution

Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable). All commands run from career/project. Windows PowerShell scripts and IDE views are guided replay, not live executions. Negative fixtures deliberately excluded from normal compilation.

## D011-A11

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/MissingImportDraft.java
packaged/fixtures/MissingImportDraft.java:5: error: cannot find symbol
        System.out.println(SourceCategory.IMPORT);
                           ^
  symbol:   variable SourceCategory
  location: class MissingImportDraft
1 error
Exit code: 1
```

## D011-A12

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/InternalPolicyDraft.java
packaged/fixtures/InternalPolicyDraft.java:4: error: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package
import com.atsj.survey.service.RoutePolicy;
                              ^
packaged/fixtures/InternalPolicyDraft.java:8: error: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package
        System.out.println(RoutePolicy.queue(SourceCategory.IMPORT));
                           ^
2 errors
Exit code: 1
```

## D011-A14

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp packaged/out com.atsj.survey.cli.PackageDemo
SUR-701 | BULK | HIGH
MANUAL
Exit code: 0
```

## D011-A16

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java
(No stdout/stderr)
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

## D011-A17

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
