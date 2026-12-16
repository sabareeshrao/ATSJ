# Day 027 — Java records and immutable typed review results

Roadmap P01 / M07 deepened; verified milestone count unchanged. 23 substantive actions, steps 454–476. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define typed value projections and ranked report ownership](../../career/day-027/01-contract.md) | 454 |
| 09:20 | [Model scalar review values with a validated Java record](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyReviewValue.java) | 455 |
| 09:40 | [Build record component and generated equality experiment](../../career/project/packaged/fixtures/records/RecordValueProbe.java) | 456 |
| 10:00 | [Verify record accessors, equality and generated display](../../career/day-027/setup/01-value-probe.sh) | 457 |
| 10:20 | [Construct a record that accidentally retains a mutable list](../../career/project/packaged/fixtures/records/UnsafeRecordProbe.java) | 458 |
| 10:40 | [Reproduce record mutation through caller-owned list](../../career/day-027/setup/02-alias-fail.sh) | 459 |
| 11:00 | [Create an immutable ranked report using a defensive compact constructor](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyReviewReport.java) | 460 |
| 11:20 | [Create the production record ownership correction probe](../../career/project/packaged/fixtures/records/SafeRecordProbe.java) | 461 |
| 11:40 | [Verify defensive ownership closes the record alias defect](../../career/day-027/setup/03-alias-fixed.sh) | 462 |
| 13:00 | [Map optional survey selection into typed record values](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRecordReview.java) | 463 |
| 13:20 | [Project ranked stream results into an immutable report](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRecordReview.java) | 464 |
| 13:40 | [Connect typed selection and ranked report to manifest execution](../../career/project/packaged/src/main/java/com/atsj/survey/cli/RecordReviewDemo.java) | 465 |
| 14:00 | [Run typed selection and ranked reports against real manifests](../../career/day-027/setup/04-record-demo.sh) | 466 |
| 14:20 | [Assert generated value behavior and compact constructor validation](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyRecordReviewTest.java) | 467 |
| 14:40 | [Verify defensive record list ownership and order-sensitive equality](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyRecordReviewTest.java) | 468 |
| 15:00 | [Verify typed selection, ranking and prior snapshot stability](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyRecordReviewTest.java) | 469 |
| 15:20 | [Add real-manifest parity checks and wire focused test entry point](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyRecordReviewTest.java) | 470 |
| 15:40 | [Register record regressions with the existing package gate](../../career/project/Makefile) | 471 |
| 16:00 | [Execute all focused record value and ownership assertions](../../career/day-027/setup/05-record-tests.sh) | 472 |
| 16:20 | [Run clean full regression and regenerate production archive](../../career/day-027/setup/06-package-regression.sh) | 473 |
| 16:35 | [Verify all nine production archive entry points and class membership](../../career/day-027/setup/07-artifact-launch.sh) | 474 |
| 16:50 | [Practice record value semantics and mutable alias isolation independently](../../career/day-027/02-practice.md) | 475 |
| 17:00 | [Handover immutable record projections and prepare sealed outcomes](../../career/day-027/03-handover.md) | 476 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-027.md) · [Question mappings](../../interview/day-027.json).

48 new and 520 prior assertions passed (568 total), plus parser probe. Mutable list alias reproduced and corrected. Real manifest selects SUR-1602 at minimum 10 and SUR-1601 at 15, and absent at 21 and header-only; separately ranked IDs remain ordered. Registry unchanged; nine JAR entry points and exact 56 production classes verified. Learner assessment pending.
