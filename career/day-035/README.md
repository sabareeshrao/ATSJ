# Day 035 — StringJoiner and structured CSV export

Roadmap P01 / M07 deepened; verified milestone count unchanged. 23 substantive actions, steps 633–655. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define fixed-schema machine CSV export and UTF-8 ownership](../../career/day-035/01-contract.md) | 633 |
| 09:20 | [Compare StringJoiner String.join and Collectors.joining](../../career/project/packaged/fixtures/csv/JoinerProbe.java) | 634 |
| 09:40 | [Execute empty joiner prefix suffix and stream joining examples](../../career/day-035/setup/01-joiner-probe.sh) | 635 |
| 10:00 | [Construct a naive CSV delimiter joining defect](../../career/project/packaged/fixtures/csv/NaiveCsvDefectProbe.java) | 636 |
| 10:20 | [Reproduce the four-field result from an unquoted comma identifier](../../career/day-035/setup/02-naive-csv-defect.sh) | 637 |
| 10:40 | [Implement quote doubling and exportable identifier validation](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyCsvExport.java) | 638 |
| 11:00 | [Assemble quoted CSV fields and CRLF records using independent joiners](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyCsvExport.java) | 639 |
| 11:20 | [Build direct accepted-domain fixture with multiline quoted and Unicode identifiers](../../career/project/packaged/fixtures/csv/CsvRoundTripFixture.java) | 640 |
| 11:40 | [Implement independent standard-library CSV field round-trip verification](../../career/day-035/setup/verify-csv.py) | 641 |
| 12:00 | [Verify ten encoded edge-case records and close the delimiter defect](../../career/day-035/setup/03-round-trip-correction.sh) | 642 |
| 13:00 | [Integrate explicit UTF-8 CSV bytes with manifest export CLI](../../career/project/packaged/src/main/java/com/atsj/survey/cli/InventoryCsvExportDemo.java) | 643 |
| 13:20 | [Create ordinary filtered large-metadata and empty machine CSV files](../../career/day-035/setup/04-manifest-export.sh) | 644 |
| 13:40 | [Independently decode all four manifest CSV artifacts and verify numeric sums](../../career/day-035/setup/05-manifest-round-trips.sh) | 645 |
| 14:00 | [Test canonical record schema order duplicates and exact numeric text](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyCsvExportTest.java) | 646 |
| 14:20 | [Test quote doubling literal multiline IDs UTF-8 and unsupported controls](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyCsvExportTest.java) | 647 |
| 14:40 | [Test predicate invocation snapshot ownership and failed export isolation](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyCsvExportTest.java) | 648 |
| 15:00 | [Test exact ordinary filtered and large metadata CSV manifest output](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyCsvExportTest.java) | 649 |
| 15:20 | [Register structured CSV regression assertions in the package gate](../../career/project/Makefile) | 650 |
| 15:40 | [Execute focused machine CSV contract assertions](../../career/day-035/setup/06-csv-tests.sh) | 651 |
| 16:00 | [Run complete regression suite and rebuild production archive](../../career/day-035/setup/07-package-regression.sh) | 652 |
| 16:20 | [Verify seventeen archive entry points and packaged CSV round trip](../../career/day-035/setup/08-artifact-launch.sh) | 653 |
| 16:40 | [Practice structured CSV joining quoting and independent parsing](../../career/day-035/02-practice.md) | 654 |
| 17:00 | [Handover structured CSV export and prepare NIO file publication](../../career/day-035/03-handover.md) | 655 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-035.md) · [Question mapping](../../interview/day-035.json).

39 new and 885 prior assertions passed (924 total), plus parser probe. Naive delimiter defect reproduced and corrected. Independent CSV parsing verifies exact ten edge-case logical rows, four manifest export variants and packaged output. Seventeen JAR entry points and exact 82 production classes verified. Learner assessment pending.
