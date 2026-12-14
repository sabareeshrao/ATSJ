# Day 003 reference verification

Environment: Linux, OpenJDK 21.0.12.1. Three Java source files compiled together in an isolated directory using javac -d out *.java. Commands: java -cp out SurveyValidationDraft; java -cp out SurveyValidationTest.

## Draft defect reproduced
```text
Normal: true
NaN: true
```

## Corrected validator regression checks
```text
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
```

10 validation assertions and 2 average assertions passed. Windows and IDE actions are replay; learner execution is not assessed.
