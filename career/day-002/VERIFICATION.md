# Day 002 reference verification

Environment: Linux, OpenJDK 21.0.12.1 and javac 21.0.12.1.
Both Java source files were compiled together in an isolated directory using javac -d out src/*.java.

## SurveyDetails

```text
SUR-101 | A | false
Images: 120, bytes: 3500000000
Location: 17.385, 78.4867
Average: 29166666.67 bytes
```

## SurveyTypeChecks

```text
Widened: 120, narrowed: 12
Promoted: 90, optional: null
Bases: 120, 120, 120, 120
Overflow: -2147483648
Parsed: 120
Invalid integer: NumberFormatException
```

## Negative compilation test

Temporary source: class InvalidPrimitive { int count = null; }

```text
InvalidPrimitive.java:1: error: incompatible types: <null> cannot be converted to int
class InvalidPrimitive { int count = null; }
                                     ^
1 error
```

Compilation of the negative test failed as expected. The temporary file is not part of the project source. Windows shell and IDE actions are guided replay; learner execution remains pending.
