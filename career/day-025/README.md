# Day 025 — Map-shaped stream projections and explicit merge policies

Roadmap P01 / M07 deepened; verified milestone count unchanged. 21 substantive actions, steps 410–430. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define strict lookup, representative and lossless grouped-ID contracts](../../career/day-025/01-contract.md) | 410 |
| 09:20 | [Create isolated first-wins merge failure fixture](../../career/project/packaged/fixtures/map-projections/FirstCandidateBrokenProbe.java) | 411 |
| 09:40 | [Reproduce the incorrect representative selection](../../career/day-025/setup/01-merge-fail.sh) | 412 |
| 10:00 | [Validate the snapshot and implement a strict ordered ID index](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyMapReview.java) | 413 |
| 10:25 | [Implement highest-image representative merging with a stable tie rule](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyMapReview.java) | 414 |
| 10:45 | [Write correction probe for highest count and first tie](../../career/project/packaged/fixtures/map-projections/RepresentativeProbe.java) | 415 |
| 11:00 | [Compile and verify highest-count merge and tie behavior](../../career/day-025/setup/02-merge-fixed.sh) | 416 |
| 11:20 | [Compose downstream ID mapping with immutable nested lists](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyMapReview.java) | 417 |
| 13:00 | [Connect all three map projections to the manifest importer](../../career/project/packaged/src/main/java/com/atsj/survey/cli/MapReviewDemo.java) | 418 |
| 13:30 | [Run actual manifest and reconcile all three views](../../career/day-025/setup/03-map-demo.sh) | 419 |
| 14:00 | [Test strict ID lookup, duplicate rejection and snapshot ownership](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyMapReviewTest.java) | 420 |
| 14:20 | [Test representative winners, tie order and missing bands](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyMapReviewTest.java) | 421 |
| 14:40 | [Test lossless grouped IDs and nested immutability](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyMapReviewTest.java) | 422 |
| 15:00 | [Test invalid null sources and null elements](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyMapReviewTest.java) | 423 |
| 15:20 | [Assert manifest parity and connect test entry point](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyMapReviewTest.java) | 424 |
| 15:40 | [Register the map review tests in the package gate](../../career/project/Makefile) | 425 |
| 16:00 | [Run focused map projection regression checks](../../career/day-025/setup/04-map-tests.sh) | 426 |
| 16:20 | [Run clean full regression and package the application](../../career/day-025/setup/05-package-regression.sh) | 427 |
| 16:35 | [Launch seven archive entry points and verify production-only packaging](../../career/day-025/setup/06-artifact-launch.sh) | 428 |
| 16:50 | [Practice duplicate policies, tie order and collection ownership](../../career/day-025/02-practice.md) | 429 |
| 17:00 | [Handover verified map projections and prepare safe absence handling](../../career/day-025/03-handover.md) | 430 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-025.md) · [Question mappings](../../interview/day-025.json).

43 new and 433 prior assertions passed (476 total), plus parser probe. Incorrect representative selection reproduced and corrected. Real manifest: 4 index entries, 3 representative bands, 4 grouped IDs, unchanged registry. Seven JAR entry points and exact 50 production classes verified. Learner assessment pending.
