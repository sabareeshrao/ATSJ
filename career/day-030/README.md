# Day 030 — Duration, Period and half-open review time windows

Roadmap P01 / M07 deepened; verified milestone count unchanged. 22 substantive actions, steps 521–542. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define elapsed and regional calendar review window contracts](../../career/day-030/01-contract.md) | 521 |
| 09:20 | [Compare calendar Period and elapsed Duration arithmetic](../../career/project/packaged/fixtures/time/CalendarElapsedProbe.java) | 522 |
| 09:40 | [Execute calendar and elapsed time arithmetic across DST](../../career/day-030/setup/01-calendar-elapsed.sh) | 523 |
| 10:00 | [Construct the inclusive-end double-counting defect](../../career/project/packaged/fixtures/time/InclusiveWindowBoundary.java) | 524 |
| 10:20 | [Capture duplicate inclusion at a shared time-window boundary](../../career/day-030/setup/02-inclusive-boundary.sh) | 525 |
| 10:40 | [Implement validated half-open Instant boundaries and elapsed duration](../../career/project/packaged/src/main/java/com/atsj/survey/service/ReviewTimeWindow.java) | 526 |
| 11:00 | [Add fixed lookback and region-specific civil-date window factories](../../career/project/packaged/src/main/java/com/atsj/survey/service/ReviewTimeWindow.java) | 527 |
| 11:20 | [Exercise corrected adjacent windows and nanosecond precision](../../career/project/packaged/fixtures/time/HalfOpenWindowBoundary.java) | 528 |
| 11:40 | [Verify half-open boundary behavior and close the duplicate defect](../../career/day-030/setup/03-half-open-correction.sh) | 529 |
| 13:00 | [Filter existing immutable review values without reselecting surveys](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyReviewWindow.java) | 530 |
| 13:20 | [Integrate calendar reporting with fixed-clock manifest review samples](../../career/project/packaged/src/main/java/com/atsj/survey/cli/TimeWindowReviewDemo.java) | 531 |
| 13:40 | [Run spring fall UTC and skipped-day manifest reporting examples](../../career/day-030/setup/04-window-demo.sh) | 532 |
| 14:00 | [Assert exact nanosecond boundaries and elapsed lookback contracts](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyReviewWindowTest.java) | 533 |
| 14:20 | [Assert regional calendar boundaries including a skipped civil date](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyReviewWindowTest.java) | 534 |
| 14:40 | [Assert independent immutable filter ownership and encounter order](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyReviewWindowTest.java) | 535 |
| 15:00 | [Verify real manifest outcome variants remain intact through date filtering](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyReviewWindowTest.java) | 536 |
| 15:20 | [Register review window assertions in the existing package gate](../../career/project/Makefile) | 537 |
| 15:40 | [Execute focused date-window and calendar regression assertions](../../career/day-030/setup/05-window-tests.sh) | 538 |
| 16:00 | [Run the complete regression gate and rebuild the archive](../../career/day-030/setup/06-package-regression.sh) | 539 |
| 16:20 | [Verify twelve archive entry points and production class membership](../../career/day-030/setup/07-artifact-launch.sh) | 540 |
| 16:40 | [Practice window endpoints and elapsed versus calendar arithmetic independently](../../career/day-030/02-practice.md) | 541 |
| 17:00 | [Handover review time windows and prepare precise decimal calculations](../../career/day-030/03-handover.md) | 542 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-030.md) · [Question mapping](../../interview/day-030.json).

45 new and 655 prior assertions passed (700 total), plus parser probe. Adjacent inclusive boundary duplication reproduced and corrected. Regional calendar windows span 23, 25, 24 or zero hours in the tested cases. Exact nanosecond boundaries, immutable filtering, duplicate retention, typed outcome parity and unchanged registry verified. Twelve JAR entry points and exact 68 production classes verified. Learner assessment pending.
