# Day 057 — Application-owned batch write port, dependency inversion and test doubles

21 substantive actions, steps 1070–1090. Brief English mentor notes; detailed upgrade pending. 38 new assertions, 1,720 total. M09 local reference accepted.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define an application-owned batch intake boundary](../../career/day-057/01-contract.md) | 1070 |
| 09:20 | [Define write-only port and independent command/result contract](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyBatchWritePort.java) | 1071 |
| 09:40 | [Reproduce premature port call before complete validation](../../career/day-057/setup/PrematureWriteProbe.java) | 1072 |
| 10:00 | [Model raw intake outcomes and inject mandatory write dependency](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyBatchIntake.java) | 1073 |
| 10:30 | [Validate the entire ordered input into accepted domain commands](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyBatchIntake.java) | 1074 |
| 11:00 | [Submit one immutable ordered batch with honest failure propagation](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyBatchIntake.java) | 1075 |
| 11:20 | [Translate independent application commands at the local storage edge](../../career/project/packaged/src/main/java/com/atsj/survey/service/LocalSurveyBatchAdapter.java) | 1076 |
| 11:45 | [Map store outcomes without losing conflict reason or index](../../career/project/packaged/src/main/java/com/atsj/survey/service/LocalSurveyBatchAdapter.java) | 1077 |
| 12:15 | [Implement a recording and failing narrow port test double](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyBatchIntakeTest.java) | 1078 |
| 13:00 | [Assert complete validation before any call to storage](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyBatchIntakeTest.java) | 1079 |
| 13:25 | [Verify one immutable ordered command list on successful validation](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyBatchIntakeTest.java) | 1080 |
| 13:50 | [Distinguish typed business rejection from infrastructure failure](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyBatchIntakeTest.java) | 1081 |
| 14:15 | [Substitute real adapter and verify unchanged registry on conflict](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyBatchIntakeTest.java) | 1082 |
| 14:40 | [Add port and adapter contract tests to the existing package suite](../../career/project/Makefile) | 1083 |
| 15:00 | [Compile clean package and execute full regression inventory](../../career/day-057/setup/package.sh) | 1084 |
| 15:20 | [Prove application compilation without a concrete adapter](../../career/day-057/setup/verify-boundary.sh) | 1085 |
| 15:40 | [Execute focused test-double and local-adapter checks](../../career/day-057/setup/focused.sh) | 1086 |
| 16:00 | [Verify independent production-JAR consumer and unchanged report](../../career/day-057/setup/PortAcceptance.java) | 1087 |
| 16:15 | [Accept M09 against interface, inversion, pattern and unit-test evidence](../../career/day-057/02-acceptance.md) | 1088 |
| 16:25 | [Practice independent dependency inversion verification](../../career/day-057/03-practice.md) | 1089 |
| 16:40 | [Hand over M09 and prepare bounded file-processing work](../../career/day-057/04-handover.md) | 1090 |

[Actual execution evidence](VERIFICATION.md) · [M09 acceptance matrix](02-acceptance.md) · [Independent practice](03-practice.md) · [Communications](../../communications/day-057.md) · [Interview questions](../../interview/day-057.json).

## Reproduce from repository root

```sh
cd career/project
sh -e ../day-057/setup/package.sh
sh ../day-057/setup/run-premature.sh # intentionally exits 1; run separately
sh -e ../day-057/setup/verify-boundary.sh
sh -e ../day-057/setup/focused.sh
sh -e ../day-057/setup/accept-package.sh
```
