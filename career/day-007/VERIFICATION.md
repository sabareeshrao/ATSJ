# Day 007 reference execution

Actual Linux/OpenJDK 21.0.12.1 commands executed in an isolated copy of the earlier Java files with out/ and fixtures/. Windows/IntelliJ interaction is guided replay. Two intentional compiler failures; 10 new and 22 previous assertions passed. Negative fixtures remain outside src/. Learner execution unassessed.

```text
$ javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/SubmissionDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ ls out/SubmissionService.class out/SurveySubmission.class
out/SubmissionService.class
out/SurveySubmission.class
Exit code: 0
```

```text
$ java -cp out SubmissionDemo
SUR-401 | MANUAL
SUR-401 | IMPORT
Average: 2.25
Latitude: 17.385
Exit code: 0
```

```text
$ javac -cp out -d out src/OverloadResolution.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out OverloadResolution
int literal: int
long literal: long
short: int
wrapper: Integer
widen or box: long
null: String
Object variable: Object
Exit code: 0
```

```text
$ javac -cp out -d out fixtures/ReturnOnlyDraft.java
fixtures/ReturnOnlyDraft.java:3: error: method count() is already defined in class ReturnOnlyDraft
    static long count() { return 1L; }
                ^
1 error
Exit code: 1
```

```text
$ javac -cp out -d out fixtures/AmbiguousNullDraft.java
fixtures/AmbiguousNullDraft.java:5: error: reference to label is ambiguous
        System.out.println(label(null));
                           ^
  both method label(String) in AmbiguousNullDraft and method label(Integer) in AmbiguousNullDraft match
1 error
Exit code: 1
```

```text
$ javac -cp out -d out src/ReturnTypeDemo.java src/ExplicitNullDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out ReturnTypeDemo
int result: 1
long result: 1
Exit code: 0
```

```text
$ java -cp out ExplicitNullDemo
String
Integer
Exit code: 0
```

```text
$ javac -cp out -d out src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java
(No stdout/stderr)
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
