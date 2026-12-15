# Day 012 — Structured exception handling and error contracts

Roadmap P01 / M07 (in progress); M06 remains in progress. 17 substantive actions, steps 161–177.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define the recoverable external intake contract](../../career/day-012/01-contract.md) | 161 |
| 09:25 | [Create a two-row intake that has no recovery](../../career/project/packaged/fixtures/UncaughtIntakeDraft.java) | 162 |
| 09:45 | [Capture the uncaught runtime failure and stack trace](../../career/day-012/setup/01-reproduce.ps1) | 163 |
| 10:05 | [Introduce a checked exception carrying a stable rejection code](../../career/project/packaged/src/main/java/com/atsj/survey/error/SurveyInputException.java) | 164 |
| 10:40 | [Translate only the existing source-parser rejection](../../career/project/packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java) | 165 |
| 11:10 | [Validate the raw record and delegate success to existing services](../../career/project/packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java) | 166 |
| 11:40 | [Create an isolated caller that ignores the declared checked exception](../../career/project/packaged/fixtures/UncheckedCallerDraft.java) | 167 |
| 13:00 | [Compile the boundary and reproduce the unhandled checked-exception diagnostic](../../career/day-012/setup/02-checked-diagnostic.ps1) | 168 |
| 13:25 | [Prepare a mixed intake scenario with per-row counters](../../career/project/packaged/src/main/java/com/atsj/survey/cli/IntakeDemo.java) | 169 |
| 13:50 | [Recover per row with try, catch and finally](../../career/project/packaged/src/main/java/com/atsj/survey/cli/IntakeDemo.java) | 170 |
| 14:20 | [Compile and execute the corrected mixed intake flow](../../career/day-012/setup/03-run-intake.ps1) | 171 |
| 14:45 | [Build reusable assertion and rejection test helpers](../../career/project/packaged/src/test/java/com/atsj/survey/service/ExternalIntakeServiceTest.java) | 172 |
| 15:05 | [Cover success, rejection codes, causes and precedence](../../career/project/packaged/src/test/java/com/atsj/survey/service/ExternalIntakeServiceTest.java) | 173 |
| 15:30 | [Run new exception tests and Day 11 packaged regression](../../career/day-012/setup/04-regressions.ps1) | 174 |
| 15:55 | [Re-run the eight historical flat-source test programs](../../career/day-012/setup/05-legacy-regression.ps1) | 175 |
| 16:25 | [Practice exception propagation, recovery and counters independently](../../career/day-012/02-practice.md) | 176 |
| 17:00 | [Record exception recovery evidence and the next dependency](../../career/day-012/03-handover.md) | 177 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-012.md) · [Question mappings](../../interview/day-012.json).

Two isolated negative fixtures, 19 new assertions, 105 prior checks passed; mixed input continued past the first rejection. Windows/IDE guided replay; learner assessment pending.
