# Day 013 — Collection-based survey registry foundations

Roadmap P01 / M07 (in progress); M06 remains in progress; M08 remains planned. 17 substantive actions, steps 178–194.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define the in-memory survey registry contract](../../career/day-013/01-contract.md) | 178 |
| 09:25 | [Reproduce a silent-overwrite design using Map.put](../../career/project/packaged/fixtures/OverwriteRegistryDraft.java) | 179 |
| 09:45 | [Compile and expose the duplicate replacement defect](../../career/day-013/setup/01-reproduce-overwrite.ps1) | 180 |
| 10:10 | [Introduce typed, instance-owned LinkedHashMap storage](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java) | 181 |
| 10:40 | [Implement duplicate-safe registration with putIfAbsent](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java) | 182 |
| 11:10 | [Add exact ID lookup and size without exposing storage](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java) | 183 |
| 11:40 | [Return an independent unmodifiable ordered List snapshot](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java) | 184 |
| 13:00 | [Exercise unique and duplicate registration by ID](../../career/project/packaged/src/main/java/com/atsj/survey/cli/RegistryDemo.java) | 185 |
| 13:25 | [Compare a missing lookup and an earlier snapshot to new registry state](../../career/project/packaged/src/main/java/com/atsj/survey/cli/RegistryDemo.java) | 186 |
| 13:50 | [Execute the corrected duplicate-safe registry flow](../../career/day-013/setup/02-run-registry.ps1) | 187 |
| 14:15 | [Define registry assertions and valid-survey fixture helper](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyRegistryTest.java) | 188 |
| 14:40 | [Test ID-value equality, duplicate preservation and invalid lookup inputs](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyRegistryTest.java) | 189 |
| 15:05 | [Test list ordering, snapshot isolation and mutation rejection](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyRegistryTest.java) | 190 |
| 15:30 | [Compile and run all registry contract assertions](../../career/day-013/setup/03-registry-tests.ps1) | 191 |
| 15:55 | [Re-run packaged and historical core Java regression suites](../../career/day-013/setup/04-regression.ps1) | 192 |
| 16:25 | [Practice collection selection and state traces independently](../../career/day-013/02-practice.md) | 193 |
| 17:00 | [Record registry acceptance evidence and next engineering assignment](../../career/day-013/03-handover.md) | 194 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-013.md) · [Question mappings](../../interview/day-013.json).

One isolated overwrite fixture, 21 new assertions and 124 prior checks passed. Single-threaded in-memory registry only. Windows/IDE guided replay; learner assessment pending.
