# Day 036 — NIO Files and controlled UTF-8 file publication

Roadmap P01 / M07 deepened; verified milestone count unchanged. 20 substantive actions, steps 656–675. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define explicit no-clobber and atomic replacement policies](../../career/day-036/01-contract.md) | 656 |
| 09:20 | [Construct isolated default-write truncation defect fixture](../../career/project/packaged/fixtures/publication/DefaultWriteDefectProbe.java) | 657 |
| 09:40 | [Reproduce silent replacement of existing export](../../career/day-036/setup/01-default-write-defect.sh) | 658 |
| 10:00 | [Validate output Path and stage in the same parent directory](../../career/project/packaged/src/main/java/com/atsj/survey/service/CsvFilePublisher.java) | 659 |
| 10:20 | [Write UTF-8 staged content and publish according to mode](../../career/project/packaged/src/main/java/com/atsj/survey/service/CsvFilePublisher.java) | 660 |
| 10:40 | [Clean up staging while preserving original failure](../../career/project/packaged/src/main/java/com/atsj/survey/service/CsvFilePublisher.java) | 661 |
| 11:00 | [Verify no-clobber policy and explicit replacement with actual content](../../career/day-036/setup/02-controlled-publication.sh) | 662 |
| 11:20 | [Integrate explicit file destination and mode into manifest export CLI](../../career/project/packaged/src/main/java/com/atsj/survey/cli/InventoryCsvFileDemo.java) | 663 |
| 11:40 | [Create ordinary manifest CSV and independently parse persisted file](../../career/day-036/setup/03-create-export.sh) | 664 |
| 12:00 | [Reject repeated CREATE and verify original four rows remain](../../career/day-036/setup/04-collision.sh) | 665 |
| 13:00 | [Publish explicit replacement boundary and empty CSV exports](../../career/day-036/setup/05-replace-export.sh) | 666 |
| 13:20 | [Build filesystem fixture and test exact CREATE and REPLACE bytes](../../career/project/packaged/src/test/java/com/atsj/survey/service/CsvFilePublisherTest.java) | 667 |
| 13:40 | [Test missing parents directory collision and malformed encoding failure](../../career/project/packaged/src/test/java/com/atsj/survey/service/CsvFilePublisherTest.java) | 668 |
| 14:00 | [Own the test directory and clean it after assertions](../../career/project/packaged/src/test/java/com/atsj/survey/service/CsvFilePublisherTest.java) | 669 |
| 14:20 | [Execute focused NIO publication assertions](../../career/day-036/setup/06-file-tests.sh) | 670 |
| 14:40 | [Register file publication contract in existing regression suite](../../career/project/Makefile) | 671 |
| 15:00 | [Run clean complete regression and rebuild production archive](../../career/day-036/setup/07-package-regression.sh) | 672 |
| 15:40 | [Verify eighteen archive entry points and persisted archive CSV](../../career/day-036/setup/08-artifact-launch.sh) | 673 |
| 16:20 | [Practice explicit file ownership and publication failures](../../career/day-036/02-practice.md) | 674 |
| 17:00 | [Handover controlled file publication and prepare buffered output](../../career/day-036/03-handover.md) | 675 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-036.md) · [Question mapping](../../interview/day-036.json).

28 new and 924 prior assertions passed (952 total), plus parser probe. Default write truncation defect reproduced and corrected. Independently parsed ordinary, filtered, large and empty CSV and verified collision preservation. Eighteen JAR entry points and exact 85 production classes verified. Provider constraints documented; learner assessment pending.
