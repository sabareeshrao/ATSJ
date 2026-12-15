# Day 011 — Package organization and domain/service responsibilities

Roadmap: P01 / M06 (in progress; formal build tooling outstanding). 19 substantive actions, steps 142–160.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define package boundaries and preserve the previous implementation](../../career/day-011/01-contract.md) | 142 |
| 09:20 | [Give the existing enum a named package](../../career/project/packaged/src/main/java/com/atsj/survey/domain/SourceCategory.java) | 143 |
| 09:45 | [Migrate record data and its domain validation dependencies](../../career/project/packaged/src/main/java/com/atsj/survey/domain/SurveyRecord.java) | 144 |
| 10:10 | [Retain the validated factory within the domain package](../../career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java) | 145 |
| 10:35 | [Keep typed and legacy submission values in the domain](../../career/project/packaged/src/main/java/com/atsj/survey/domain/TypedSubmission.java) | 146 |
| 11:00 | [Move preparation orchestration behind explicit domain imports](../../career/project/packaged/src/main/java/com/atsj/survey/service/TypedSubmissionService.java) | 147 |
| 11:25 | [Restrict routing rules to the service package](../../career/project/packaged/src/main/java/com/atsj/survey/service/RoutePolicy.java) | 148 |
| 11:50 | [Represent a route and priority as a named result](../../career/project/packaged/src/main/java/com/atsj/survey/domain/RouteDecision.java) | 149 |
| 13:00 | [Expose one public routing facade over the internal policy](../../career/project/packaged/src/main/java/com/atsj/survey/service/RoutingService.java) | 150 |
| 13:20 | [Construct an isolated missing-import fixture](../../career/project/packaged/fixtures/MissingImportDraft.java) | 151 |
| 13:40 | [Compile the packaged dependencies and reproduce the missing import](../../career/day-011/setup/01-missing-import.ps1) | 152 |
| 14:00 | [Prove that imports cannot bypass package-private access](../../career/day-011/setup/02-internal-policy.ps1) | 153 |
| 14:20 | [Correct the client with imports and the public service facade](../../career/project/packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java) | 154 |
| 14:45 | [Compile and run the client using its fully qualified main class](../../career/day-011/setup/03-run-packaged.ps1) | 155 |
| 15:05 | [Build package-aware routing integration and boundary tests](../../career/project/packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java) | 156 |
| 15:30 | [Run all eleven packaged integration checks](../../career/day-011/setup/04-packaged-tests.ps1) | 157 |
| 15:55 | [Re-run all eight historical test programs without changing their sources](../../career/day-011/setup/05-legacy-regression.ps1) | 158 |
| 16:25 | [Practice namespace collisions, imports and access boundaries independently](../../career/day-011/02-practice.md) | 159 |
| 17:00 | [Record package-boundary delivery and the next engineering dependency](../../career/day-011/03-handover.md) | 160 |

[Independent exercises](02-practice.md) · [Execution evidence](VERIFICATION.md) · [Engineering communications](../../communications/day-011.md) · [Question mappings](../../interview/day-011.json).

## Supporting migrated files

- [SurveyValidator.java](../../career/project/packaged/src/main/java/com/atsj/survey/domain/SurveyValidator.java)
- [BatchResult.java](../../career/project/packaged/src/main/java/com/atsj/survey/domain/BatchResult.java)
- [FullSurveyBatch.java](../../career/project/packaged/src/main/java/com/atsj/survey/domain/FullSurveyBatch.java)
- [SurveySubmission.java](../../career/project/packaged/src/main/java/com/atsj/survey/domain/SurveySubmission.java)
- [SubmissionService.java](../../career/project/packaged/src/main/java/com/atsj/survey/service/SubmissionService.java)
- [BatchSubmissionService.java](../../career/project/packaged/src/main/java/com/atsj/survey/service/BatchSubmissionService.java)
- [Internal policy negative fixture](../../career/project/packaged/fixtures/InternalPolicyDraft.java)

11 new assertions and 94 historical assertions passed. Windows / IntelliJ guided replay. Learner assessment pending.
