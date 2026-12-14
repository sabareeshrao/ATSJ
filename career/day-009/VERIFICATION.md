# Day 009 reference execution

Actual Linux/OpenJDK 21.0.12.1 commands executed in an isolated copy of the Java files. Windows/IntelliJ interaction is guided replay. One intentional compiler failure; 17 new and 44 previous assertions passed. Learner execution unassessed.

```text
$ javac -d out src/SourceCategory.java src/SourceCategoryDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out SourceCategoryDemo
MANUAL | Manual entry
IMPORT | File import
PARTNER | Partner feed
Same constant: true
Lowercase: UNKNOWN_SOURCE
Exit code: 0
```

```text
$ javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/SourceCategory.java src/TypedSubmission.java src/TypedSubmissionService.java
(No stdout/stderr)
Exit code: 0
```

```text
$ javac -cp out -d out fixtures/EnumStringDraft.java
fixtures/EnumStringDraft.java:3: error: incompatible types: String cannot be converted to SourceCategory
        TypedSubmissionService.prepareAllFrom("IMPORT");
                                              ^
Note: Some messages have been simplified; recompile with -Xdiags:verbose to get full output
1 error
Exit code: 1
```

```text
$ javac -cp out -d out src/TypedSubmissionDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out TypedSubmissionDemo
SUR-601 | IMPORT
SUR-602 | IMPORT
Default: MANUAL
External: PARTNER
Unknown: UNKNOWN_SOURCE
Exit code: 0
```

```text
$ javac -cp out -d out src/TypedSubmissionTest.java src/BatchSubmissionTest.java src/SubmissionTest.java src/AcceptedSurveyImport.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java
(No stdout/stderr)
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
