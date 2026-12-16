# Day 024 — Collectors and grouped stream reductions

Roadmap P01 / M07 deepened; verified milestone count unchanged. 23 substantive actions, steps 387–409.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define grouped and partitioned survey reporting contracts](../../career/day-024/01-contract.md) | 387 |
| 09:20 | [Create isolated duplicate-key toMap failure fixture](../../career/project/packaged/fixtures/collectors/CollectorCollisionBrokenProbe.java) | 388 |
| 09:40 | [Run naive toMap and reproduce duplicate key exception](../../career/day-024/setup/01-collision-fail.sh) | 389 |
| 10:00 | [Correct word-length grouping with a list per key](../../career/project/packaged/fixtures/collectors/CollectorCollisionProbe.java) | 390 |
| 10:20 | [Execute corrected grouping and verify all input words survive](../../career/day-024/setup/02-collision-fixed.sh) | 391 |
| 10:45 | [Classify survey image counts with explicit enum boundaries](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyImageBand.java) | 392 |
| 11:05 | [Validate grouped review input and take a stable snapshot](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyGroupedReview.java) | 393 |
| 11:30 | [Compose a downstream collector that finishes each group as a numeric summary](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyGroupedReview.java) | 394 |
| 13:00 | [Group eligible surveys with an EnumMap and immutable summary values](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyGroupedReview.java) | 395 |
| 13:25 | [Partition the full snapshot and preserve both boolean keys in explicit order](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyGroupedReview.java) | 396 |
| 13:50 | [Format group summaries and independently reconcile additive totals](../../career/project/packaged/src/main/java/com/atsj/survey/cli/GroupedReviewDemo.java) | 397 |
| 14:10 | [Connect grouped and partitioned reports to the actual manifest snapshot](../../career/project/packaged/src/main/java/com/atsj/survey/cli/GroupedReviewDemo.java) | 398 |
| 14:30 | [Execute grouped manifest and inspect group and partition parity](../../career/day-024/setup/03-group-demo.sh) | 399 |
| 14:50 | [Assert classifier boundaries, band ordering, weighted ratios and snapshot ownership](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyGroupedReviewTest.java) | 400 |
| 15:10 | [Assert partition keys, empty measurements and one predicate visit per record](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyGroupedReviewTest.java) | 401 |
| 15:30 | [Test collector overflow, validation, callbacks and downstream counting](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyGroupedReviewTest.java) | 402 |
| 15:45 | [Verify real manifest buckets and run all test sections from the test entry point](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyGroupedReviewTest.java) | 403 |
| 15:55 | [Register the grouped collector regression in the existing package gate](../../career/project/Makefile) | 404 |
| 16:05 | [Execute focused grouping and partition boundary tests](../../career/day-024/setup/04-group-tests.sh) | 405 |
| 16:20 | [Run full clean regression and package the production JAR](../../career/day-024/setup/05-package-regression.sh) | 406 |
| 16:35 | [Launch all six JAR entry points and verify exact production class membership](../../career/day-024/setup/06-artifact-launch.sh) | 407 |
| 16:50 | [Practice collection shape, missing groups, duplicate keys and downstream counting](../../career/day-024/02-practice.md) | 408 |
| 17:00 | [Handover verified group and partition reporting; prepare explicit map merge policies](../../career/day-024/03-handover.md) | 409 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-024.md) · [Question mappings](../../interview/day-024.json).

45 new and 388 prior assertions passed (433 total), plus parser probe. Duplicate-key failure reproduced and lossless correction verified. Actual manifest SMALL 2/7/70, MEDIUM 1/10/100, LARGE 1/20/200; partition false 2/7/70 and true 2/30/300; group/partition parity and unchanged registry. Six JAR entry points, exact 48 production classes. Learner assessment pending.
