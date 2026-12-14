# Day 005 reference execution

Linux / OpenJDK 21.0.12.1. Source compiled in an isolated directory using the existing SurveyValidator implementation. Commands below are actual Linux reference commands; Windows and IDE interfaces are guided replay. Learner execution unassessed.

```text
$ javac -d out src/SurveyRecord.java src/RecordArrayDemo.java src/ReferenceDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out RecordArrayDemo
Initial slot: null
Length: 3
First ID: SUR-201
Second latitude: 91.0
Third slot: null
Exit code: 0
```

```text
$ java -cp out ReferenceDemo
Same reference: true
Inside method: SUR-999
Caller ID: SUR-201
Exit code: 0
```

```text
$ javac -d out src/SurveyRecord.java src/SurveyValidator.java src/RecordBatchDraft.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out RecordBatchDraft
SUR-201: VALID
Exception in thread "main" java.lang.NullPointerException: Cannot read field "id" because "<local5>" is null
	at RecordBatchDraft.main(RecordBatchDraft.java:5)
Exit code: 1
```

```text
$ javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/FullSurveyDemo.java src/FullSurveyBatchTest.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out FullSurveyDemo
0: VALID
1: INVALID_LATITUDE
2: MISSING_RECORD
3: INVALID_ID
4: VALID
Accepted: 2, rejected: 3
First invalid index: 1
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
