# Day 006 reference execution

Actual Linux/OpenJDK 21.0.12.1 execution in an isolated copy of career/project, including an out directory and fixtures directory. Windows/IntelliJ interactions are replay only. Source files match the intended repository paths. One expected compilation failure; 12 new and 10 prior assertions pass. No learner mastery inferred.

```text
$ javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java
(No stdout/stderr)
Exit code: 0
```

```text
$ ls out/AcceptedSurvey.class
out/AcceptedSurvey.class
Exit code: 0
```

```text
$ javac -cp out -d out fixtures/PrivateAccessDraft.java
fixtures/PrivateAccessDraft.java:4: error: id has private access in AcceptedSurvey
        System.out.println(survey.id);
                                 ^
1 error
Exit code: 1
```

```text
$ javac -cp out -d out src/AcceptedSurveyDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out AcceptedSurveyDemo
ID: SUR-301
Count: 2
Bytes: 5
Coordinates: 0.0, 0.0
Average: 2.5
Exit code: 0
```

```text
$ javac -cp out -d out src/AcceptedSurveyImport.java src/AcceptedImportDemo.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out AcceptedImportDemo
Accepted array length: 2
SUR-301 | average bytes: 2.5
SUR-303 | average bytes: 2.5
Direct construction rejected: INVALID_LATITUDE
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
