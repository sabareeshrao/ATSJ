# Actual Day 010 reference runs

Linux OpenJDK 21.0.12.1. 12 new assertions; earlier full suites not rerun. Windows and IDE guided replay.

```text
$ javac -d out src/SourceCategory.java fixtures/RouteFallthroughDraft.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out RouteFallthroughDraft
MANUAL -> BULK
IMPORT -> BULK
PARTNER -> PARTNER_CHECK
Exit code: 0
```

```text
$ javac -cp out -d out src/RouteStatement.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out RouteStatement
MANUAL -> REVIEW
IMPORT -> BULK
PARTNER -> PARTNER_CHECK
Exit code: 0
```

```text
$ javac -cp out -d out fixtures/IncompleteRouteDraft.java
fixtures/IncompleteRouteDraft.java:3: error: the switch expression does not cover all possible input values
        return switch (source) {
               ^
1 error
Exit code: 1
```

```text
$ javac -cp out -d out src/RoutePolicy.java src/RouteDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out RouteDemo
MANUAL -> REVIEW
IMPORT -> BULK
PARTNER -> PARTNER_CHECK
IMPORT 99: NORMAL
IMPORT 100: HIGH
PARTNER 100: NORMAL
Null: INVALID_SOURCE
Exit code: 0
```

```text
$ javac -cp out -d out src/RoutePolicyTest.java
(No stdout/stderr)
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
