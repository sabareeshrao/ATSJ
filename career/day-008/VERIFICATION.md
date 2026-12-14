# Day 008 reference execution

Actual Linux/OpenJDK 21.0.12.1 commands executed in an isolated copy of the Java files with out/ and fixtures/. Windows/IntelliJ interaction is guided replay. One intentional compiler failure; 12 new and 32 previous assertions passed. Learner execution unassessed.

```text
$ javac -d out src/VarargsDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out VarargsDemo
Zero: 0
One: 4
Many: 18
Array: 18
Choose one: fixed
Choose many: varargs
Choose array: varargs
Exit code: 0
```

```text
$ javac -d out fixtures/VarargsOrderDraft.java
fixtures/VarargsOrderDraft.java:2: error: varargs parameter must be the last parameter
    static void report(int... counts, String source) { }
                              ^
1 error
Exit code: 1
```

```text
$ javac -d out src/VarargsOrderDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out VarargsOrderDemo
IMPORT: 2
MANUAL: 0
Exit code: 0
```

```text
$ javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/BatchSubmissionDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ ls out/BatchSubmissionService.class out/BatchSubmissionDemo.class
out/BatchSubmissionDemo.class
out/BatchSubmissionService.class
Exit code: 0
```

```text
$ java -cp out BatchSubmissionDemo
SUR-501 | IMPORT
SUR-502 | IMPORT
Default: MANUAL
Empty: 0
Null array: MISSING_ARRAY
Null element: MISSING_RECORD
Exit code: 0
```

```text
$ javac -cp out -d out src/BatchSubmissionTest.java src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java
(No stdout/stderr)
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
