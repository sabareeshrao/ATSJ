# Day 021 — Lambda expressions and reusable predicate-based filtering

Roadmap P01 / M07 deepened, verified status unchanged; M08/M09/M11 remain planned. 21 substantive actions, steps 323–343.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Design a composable filtering pipeline before sorting and pagination](../../career/day-021/01-contract.md) | 323 |
| 09:20 | [Declare a generic consumer Predicate and understand lambda target typing](../../career/project/packaged/src/main/java/com/atsj/survey/util/FilteredViews.java) | 324 |
| 09:40 | [Implement snapshot-based filtering with one callback per source item](../../career/project/packaged/src/main/java/com/atsj/survey/util/FilteredViews.java) | 325 |
| 10:00 | [Create an inclusive minimum-image predicate with a captured parameter](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyFilters.java) | 326 |
| 10:20 | [Add long-byte thresholds and a block lambda for exact ID prefixes](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyFilters.java) | 327 |
| 10:45 | [Write an isolated probe that captures a reassigned local threshold](../../career/project/packaged/fixtures/functional/CaptureProbe.java) | 328 |
| 11:05 | [Reproduce the non-effectively-final lambda compiler diagnostic](../../career/day-021/setup/01-capture-fail.sh) | 329 |
| 11:25 | [Separate a stable captured value from mutable user selection](../../career/project/packaged/fixtures/functional/CaptureProbe.java) | 330 |
| 13:00 | [Recompile corrected capture and verify preserved selection behavior](../../career/day-021/setup/02-capture-fixed.sh) | 331 |
| 13:20 | [Compose AND, OR, NOT and Unicode prefix over a real manifest](../../career/project/packaged/src/main/java/com/atsj/survey/cli/FilteredReviewDemo.java) | 332 |
| 13:40 | [Rank only matching records, page the matching total and preserve original registry](../../career/project/packaged/src/main/java/com/atsj/survey/cli/FilteredReviewDemo.java) | 333 |
| 14:00 | [Execute the actual filter-sort-page pipeline and inspect matching totals](../../career/day-021/setup/03-filtered-demo.sh) | 334 |
| 14:20 | [Test predicate variance, stable immutable snapshots and anonymous equivalence](../../career/project/packaged/src/test/java/com/atsj/survey/service/FilteredViewsTest.java) | 335 |
| 14:45 | [Verify inclusive thresholds, composition truth behavior and short-circuit calls](../../career/project/packaged/src/test/java/com/atsj/survey/service/FilteredViewsTest.java) | 336 |
| 15:05 | [Verify real filtered pages, zero matching total and unchanged registry](../../career/project/packaged/src/test/java/com/atsj/survey/service/FilteredViewsTest.java) | 337 |
| 15:20 | [Register functional filtering regression in the existing Make test gate](../../career/project/Makefile) | 338 |
| 15:35 | [Run all 36 focused functional filtering assertions](../../career/day-021/setup/04-filter-tests.sh) | 339 |
| 15:50 | [Run a clean full regression and package the expanded application](../../career/day-021/setup/05-package-regression.sh) | 340 |
| 16:10 | [Verify original, ordered and filtered JAR launch behavior and exact archive contents](../../career/day-021/setup/06-artifact-launch.sh) | 341 |
| 16:30 | [Independently exercise lambda capture and composed filtering](../../career/day-021/02-practice.md) | 342 |
| 17:00 | [Handover reusable predicate filtering and prepare Stream API foundations](../../career/day-021/03-handover.md) | 343 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-021.md) · [Question mappings](../../interview/day-021.json).

36 new and 277 prior assertions passed (313 total), separate parser probe passed. Initial lambda capture compiler defect corrected. Actual AND/OR/NOT, Unicode prefix, filtered ranked pages, matching total2, zero matches and unchanged registry37 images verified. Clean executable JAR and three entry points verified; 40 production classes; no test/source/data payload. Learner assessment pending.
