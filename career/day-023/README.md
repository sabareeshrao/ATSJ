# Day 023 — Primitive streams and numeric reductions

Roadmap P01 / M07 deepened; verified milestone count unchanged. 22 substantive actions, steps 365–386.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define record, image and byte totals with explicit empty and overflow contracts](../../career/day-023/01-contract.md) | 365 |
| 09:20 | [Write a deliberately unsafe IntStream and LongStream sum probe](../../career/project/packaged/fixtures/numeric/PrimitiveTotalsBrokenProbe.java) | 366 |
| 09:40 | [Execute unsafe primitive sums and reproduce both overflow failures](../../career/day-023/setup/01-overflow-fail.sh) | 367 |
| 10:00 | [Widen primitive image counts before an exact long reduction](../../career/project/packaged/fixtures/numeric/PrimitiveTotalsProbe.java) | 368 |
| 10:25 | [Replace byte sum with checked addition and assert rejection at the long boundary](../../career/project/packaged/fixtures/numeric/PrimitiveTotalsProbe.java) | 369 |
| 10:50 | [Verify widened image total and explicit long overflow rejection](../../career/day-023/setup/02-overflow-fixed.sh) | 370 |
| 11:10 | [Define an immutable typed summary with optional primitive measurements](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyNumericSummary.java) | 371 |
| 11:35 | [Validate and materialize matching surveys once before multiple measurements](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyNumericReview.java) | 372 |
| 13:00 | [Count matching records and compute checked image and byte totals](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyNumericReview.java) | 373 |
| 13:20 | [Calculate minimum, maximum and average image counts without inventing empty values](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyNumericReview.java) | 374 |
| 13:40 | [Distinguish DoubleStream mean from weighted bytes-per-image ratio](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyNumericReview.java) | 375 |
| 14:00 | [Format optional integer and double measurements for the console](../../career/project/packaged/src/main/java/com/atsj/survey/cli/NumericReviewDemo.java) | 376 |
| 14:20 | [Run full, filtered and empty summaries against the manifest and compare a loop](../../career/project/packaged/src/main/java/com/atsj/survey/cli/NumericReviewDemo.java) | 377 |
| 14:40 | [Execute real manifest summaries and inspect record count versus image count](../../career/day-023/setup/03-numeric-demo.sh) | 378 |
| 15:00 | [Test exact totals, extrema, distinct means, one predicate pass and empty results](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyNumericReviewTest.java) | 379 |
| 15:20 | [Verify overflow boundaries, validation, arithmetic practice and actual manifest consistency](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyNumericReviewTest.java) | 380 |
| 15:40 | [Register numeric review tests in the existing build and package gate](../../career/project/Makefile) | 381 |
| 15:50 | [Execute the focused numeric review regression suite](../../career/day-023/setup/04-numeric-tests.sh) | 382 |
| 16:05 | [Run clean regression and rebuild the production-only executable JAR](../../career/day-023/setup/05-package-regression.sh) | 383 |
| 16:25 | [Launch all five JAR entry points and verify exact class membership](../../career/day-023/setup/06-artifact-launch.sh) | 384 |
| 16:40 | [Practice primitive stream reductions, overflow and denominator choice independently](../../career/day-023/02-practice.md) | 385 |
| 17:00 | [Handover verified numeric metrics and prepare grouped stream reductions](../../career/day-023/03-handover.md) | 386 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-023.md) · [Question mappings](../../interview/day-023.json).

41 new and 347 prior assertions passed (388 total), plus parser probe. Both wraps reproduced and checked correction verified. Actual all4 surveys/37 images/370 bytes; filtered2/30/300, optional empty results, distinct mean/weighted ratios under nonuniform input, loop parity and unchanged registry. Five JAR entry points, exact45 production classes. Learner assessment pending.
