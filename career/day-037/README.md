# Day 037 — Buffered streaming CSV export and Writer resource ownership

Roadmap P01 / M07 deepened; verified milestone count unchanged. 20 substantive actions, steps 676–695. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define incremental CSV and caller-owned Writer contract](../../career/day-037/01-contract.md) | 676 |
| 09:20 | [Construct premature buffer visibility defect fixture](../../career/project/packaged/fixtures/streamcsv/UnclosedBufferProbe.java) | 677 |
| 09:40 | [Reproduce zero visible bytes before buffer closure](../../career/day-037/setup/01-buffer-defect.sh) | 678 |
| 10:00 | [Validate inputs and emit header through caller-owned Writer](../../career/project/packaged/src/main/java/com/atsj/survey/service/StreamingSurveyCsv.java) | 679 |
| 10:20 | [Write selected CSV fields incrementally using existing identifier encoding](../../career/project/packaged/src/main/java/com/atsj/survey/service/StreamingSurveyCsv.java) | 680 |
| 10:40 | [Extract shared staged publication policy without changing legacy contract](../../career/day-037/02-shared-publication.patch) | 681 |
| 11:00 | [Own UTF-8 BufferedWriter and close before publishing staged output](../../career/project/packaged/src/main/java/com/atsj/survey/service/StreamingCsvFilePublisher.java) | 682 |
| 11:20 | [Verify completed buffered file before publication and close defect](../../career/day-037/setup/02-close-correction.sh) | 683 |
| 11:40 | [Integrate buffered CSV publication into manifest CLI](../../career/project/packaged/src/main/java/com/atsj/survey/cli/InventoryStreamingCsvDemo.java) | 684 |
| 12:00 | [Verify ordinary and boundary streamed files and byte parity with legacy export](../../career/day-037/setup/03-stream-manifest.sh) | 685 |
| 13:00 | [Verify filtered replacement and header-only streaming export](../../career/day-037/setup/04-stream-replace.sh) | 686 |
| 13:20 | [Test incremental writes snapshot consistency and caller ownership](../../career/project/packaged/src/test/java/com/atsj/survey/service/StreamingSurveyCsvTest.java) | 687 |
| 13:40 | [Test mid-write failure and nested suppressed exceptions](../../career/project/packaged/src/test/java/com/atsj/survey/service/StreamingSurveyCsvTest.java) | 688 |
| 14:00 | [Test incomplete staging isolation and resource cleanup](../../career/project/packaged/src/test/java/com/atsj/survey/service/StreamingSurveyCsvTest.java) | 689 |
| 14:20 | [Execute focused incremental Writer and publication assertions](../../career/day-037/setup/05-stream-tests.sh) | 690 |
| 14:40 | [Register streaming CSV tests in the regression suite](../../career/project/Makefile) | 691 |
| 15:00 | [Run complete clean regression and rebuild archive](../../career/day-037/setup/06-package-regression.sh) | 692 |
| 15:40 | [Verify nineteen archive entry points and streaming CSV from JAR](../../career/day-037/setup/07-artifact-launch.sh) | 693 |
| 16:20 | [Practice buffered output failure ownership and parity](../../career/day-037/03-practice.md) | 694 |
| 17:00 | [Handover incremental CSV and prepare compressed archive export](../../career/day-037/04-handover.md) | 695 |

[Independent practice](03-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-037.md) · [Question mapping](../../interview/day-037.json).

29 new and 952 prior assertions passed (981 total), plus parser probe. Premature buffered visibility reproduced and corrected. Independent parsing and legacy byte parity verified; nineteen JAR entry points and exact 90 production classes verified. Incremental output still uses an in-memory input snapshot. Learner assessment pending.
