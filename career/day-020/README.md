# Day 020 — Comparable, Comparator and safe sorted review views

Roadmap P01 / M07 deepened, verified status unchanged; M08/M09/M11 remain planned. 20 substantive actions, steps 303–322.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define natural and policy-based ordering without mutating registry state](../../career/day-020/01-contract.md) | 303 |
| 09:20 | [Declare a bounded natural-order method using Comparable](../../career/project/packaged/src/main/java/com/atsj/survey/util/OrderedViews.java) | 304 |
| 09:40 | [Implement a producer-list and consumer-comparator sorted copy](../../career/project/packaged/src/main/java/com/atsj/survey/util/OrderedViews.java) | 305 |
| 10:00 | [Compose a descending image-count comparator with ascending ID tie-break](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyOrders.java) | 306 |
| 10:20 | [Implement the initial subtraction-based byte comparator before boundary testing](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyOrders.java) | 307 |
| 10:45 | [Create a focused large-byte ordering assertion probe](../../career/project/packaged/fixtures/ordering/ByteOrderProbe.java) | 308 |
| 11:05 | [Reproduce incorrect byte ranking with the initial comparator](../../career/day-020/setup/01-overflow-probe.sh) | 309 |
| 11:25 | [Replace narrowing arithmetic with Long.compare](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyOrders.java) | 310 |
| 13:00 | [Re-run the exact large-byte probe and verify the ranking correction](../../career/day-020/setup/02-corrected-probe.sh) | 311 |
| 13:20 | [Sort actual survey snapshots and paginate globally ordered results](../../career/project/packaged/src/main/java/com/atsj/survey/cli/OrderedReviewDemo.java) | 312 |
| 13:40 | [Apply alternate byte ranking and compare against original registry order](../../career/project/packaged/src/main/java/com/atsj/survey/cli/OrderedReviewDemo.java) | 313 |
| 14:00 | [Execute natural IDs, ranked pages and original order verification](../../career/day-020/setup/03-ordered-demo.sh) | 314 |
| 14:20 | [Verify natural ordering, inherited bounds and consumer comparator compatibility](../../career/project/packaged/src/test/java/com/atsj/survey/service/OrderedViewsTest.java) | 315 |
| 14:45 | [Test large numeric values, deterministic ties and actual sorted pagination](../../career/project/packaged/src/test/java/com/atsj/survey/service/OrderedViewsTest.java) | 316 |
| 15:05 | [Register OrderedViewsTest in the existing regression gate](../../career/project/Makefile) | 317 |
| 15:25 | [Run the 26 focused comparison and ordering assertions](../../career/day-020/setup/04-ordering-tests.sh) | 318 |
| 15:45 | [Execute the complete clean expanded regression and JAR package](../../career/day-020/setup/05-package-regression.sh) | 319 |
| 16:05 | [Verify original and ordered JAR launches plus exact production archive contents](../../career/day-020/setup/06-artifact-launch.sh) | 320 |
| 16:30 | [Practice comparison contracts and sorting policies independently](../../career/day-020/02-practice.md) | 321 |
| 17:00 | [Record ordering acceptance and prepare functional filtering](../../career/day-020/03-handover.md) | 322 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-020.md) · [Question mappings](../../interview/day-020.json).

26 new and 251 prior assertions passed (277 total), separate parser probe passed. Initial byte-ranking bug corrected and natural plus custom ranked pages verified. Clean executable JAR and both entry points verified; 37 production class entries, no test/source/data payload. Learner assessment pending.
