# Day 014 — Explicit updates, ID and value equality contracts

Roadmap P01 / M07 (in progress); M06 remains in progress; M08 stays planned pending phase prerequisites. 16 substantive actions, steps 195–210.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define update-only behavior and distinguish registry identity from value equality](../../career/day-014/01-contract.md) | 195 |
| 09:25 | [Build a value-equality probe with independent objects and a HashSet](../../career/project/packaged/src/main/java/com/atsj/survey/cli/EqualityDemo.java) | 196 |
| 09:45 | [Run the pre-change probe and reproduce the metadata-equality failure](../../career/day-014/setup/01-reproduce-equality.ps1) | 197 |
| 10:15 | [Add an existing-ID-only update method using Map.replace](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java) | 198 |
| 10:50 | [Override equals with a complete immutable metadata comparison](../../career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java) | 199 |
| 11:20 | [Implement hashCode using the same five immutable fields](../../career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java) | 200 |
| 11:50 | [Trace update, duplicate refusal, missing ID and previous snapshot](../../career/project/packaged/src/main/java/com/atsj/survey/cli/UpdateDemo.java) | 201 |
| 13:00 | [Execute corrected equality and explicit-update demos](../../career/day-014/setup/02-run-update-equality.ps1) | 202 |
| 13:30 | [Prepare assertion helpers and independent replacement fixtures](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyUpdateEqualityTest.java) | 203 |
| 14:00 | [Assert update-only semantics, stable order, old snapshot and invalid input](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyUpdateEqualityTest.java) | 204 |
| 14:30 | [Assert equality laws, every field and signed-zero policy](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyUpdateEqualityTest.java) | 205 |
| 15:00 | [Prove hash compatibility and value-key collection behavior](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyUpdateEqualityTest.java) | 206 |
| 15:30 | [Compile and execute the 32 update and equality assertions](../../career/day-014/setup/03-update-equality-tests.ps1) | 207 |
| 15:55 | [Re-run all prior packaged and historical Java regression suites](../../career/day-014/setup/04-regression.ps1) | 208 |
| 16:25 | [Practice update traces and equality independently](../../career/day-014/02-practice.md) | 209 |
| 17:00 | [Record acceptance evidence and next interface assignment](../../career/day-014/03-handover.md) | 210 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-014.md) · [Question mappings](../../interview/day-014.json).

32 new and 145 prior assertions passed (177 total); one pre-change identity-equality failure reproduced and corrected. In-memory single-threaded reference only. Learner assessment pending.
