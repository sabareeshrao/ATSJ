# Day 026 — Optional and safe absence handling in survey review

Roadmap P01 / M07 deepened; verified milestone count unchanged. 23 substantive actions, steps 431–453. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define explicit absence, eligibility and fallback contracts](../../career/day-026/01-contract.md) | 431 |
| 09:20 | [Create isolated unsafe Optional.of lookup probe](../../career/project/packaged/fixtures/optional/UnsafeOptionalProbe.java) | 432 |
| 09:40 | [Reproduce NullPointerException at the Optional boundary](../../career/day-026/setup/01-optional-fail.sh) | 433 |
| 10:00 | [Build an Optional adapter over the existing nullable lookup](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyOptionalReview.java) | 434 |
| 10:20 | [Create safe missing-lookup verification probe](../../career/project/packaged/fixtures/optional/SafeOptionalProbe.java) | 435 |
| 10:40 | [Verify empty lookup rather than a null crash](../../career/day-026/setup/02-optional-fixed.sh) | 436 |
| 11:00 | [Compose eligibility and lazy preferred-or-fallback lookup](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyOptionalReview.java) | 437 |
| 11:20 | [Add an explicit required-survey lookup](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyOptionalReview.java) | 438 |
| 11:40 | [Build a controlled eager versus lazy supplier experiment](../../career/project/packaged/fixtures/optional/FallbackEvaluationProbe.java) | 439 |
| 13:00 | [Measure eager and lazy fallback evaluation](../../career/day-026/setup/03-fallback-evaluation.sh) | 440 |
| 13:20 | [Integrate Optional choices and mapped display values with the manifest](../../career/project/packaged/src/main/java/com/atsj/survey/cli/OptionalReviewDemo.java) | 441 |
| 13:45 | [Execute present, fallback, rejected and empty manifest selection](../../career/day-026/setup/04-optional-demo.sh) | 442 |
| 14:10 | [Test nullable lookup, required lookup and unsafe Optional creation](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyOptionalReviewTest.java) | 443 |
| 14:30 | [Verify fallback lookup order and single evaluation of identical IDs](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyOptionalReviewTest.java) | 444 |
| 14:50 | [Test invalid requests and propagation of genuine failures](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyOptionalReviewTest.java) | 445 |
| 15:10 | [Test Optional mapping, flattening and supplier evaluation](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyOptionalReviewTest.java) | 446 |
| 15:30 | [Assert real manifest choices and register all focused checks](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyOptionalReviewTest.java) | 447 |
| 15:45 | [Register the Optional regression in the existing package gate](../../career/project/Makefile) | 448 |
| 16:00 | [Run focused Optional lookup and selection assertions](../../career/day-026/setup/05-optional-tests.sh) | 449 |
| 16:20 | [Run the clean full regression and build the production JAR](../../career/day-026/setup/06-package-regression.sh) | 450 |
| 16:35 | [Launch all eight packaged entry points and inspect the archive](../../career/day-026/setup/07-artifact-launch.sh) | 451 |
| 16:50 | [Practice safe lookup, lazy fallback and composition independently](../../career/day-026/02-practice.md) | 452 |
| 17:00 | [Handover Optional review and prepare value-oriented result records](../../career/day-026/03-handover.md) | 453 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-026.md) · [Question mappings](../../interview/day-026.json).

44 new and 476 prior assertions passed (520 total), plus parser probe. Unsafe Optional creation reproduced and corrected. Real manifest selects SUR-1602 at 10, SUR-1601 at 15 and none at 21; header-only input also yields none. Registry unchanged; all eight JAR entry points and exact 52 production classes verified. Learner assessment pending.
