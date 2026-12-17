# Day 044 — Reusable manifest validation diagnostics and immutable validation report export

Roadmap P01 / M07 deepened; verified milestone count unchanged. 20 substantive actions, steps 816–835. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define reusable version-one validation report schema](../../career/day-044/01-contract.md) | 816 |
| 09:20 | [Construct accepted-only report loss defect fixture](../../career/project/packaged/fixtures/validationreport/AcceptedOnlyReportProbe.java) | 817 |
| 09:40 | [Reproduce missing rejected row in accepted-only output](../../career/day-044/setup/01-report-defect.sh) | 818 |
| 10:00 | [Define typed status diagnostic code and optional comparison invariants](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestValidationReport.java) | 819 |
| 10:20 | [Snapshot ordered rows and derive zero-inclusive status summaries](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestValidationReport.java) | 820 |
| 10:40 | [Project typed batch outcomes back to original physical rows](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestValidationReport.java) | 821 |
| 11:00 | [Serialize fixed six-column validation CSV and publish without overwrite](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestValidationCsv.java) | 822 |
| 11:20 | [Expose report publication and aggregate exit code in CLI](../../career/project/packaged/src/main/java/com/atsj/survey/cli/ManifestValidationReportDemo.java) | 823 |
| 11:40 | [Verify corrected seven-row export includes rejection and mismatch](../../career/day-044/setup/02-mixed-report.sh) | 824 |
| 12:00 | [Verify valid duplicates and header-only empty CSV](../../career/day-044/setup/03-valid-empty-report.sh) | 825 |
| 13:00 | [Verify no-clobber collision and global input rejection](../../career/day-044/setup/04-publication-errors.sh) | 826 |
| 13:20 | [Test mixed real requests and exact diagnostic and flag projection](../../career/project/packaged/src/test/java/com/atsj/survey/service/ManifestValidationReportTest.java) | 827 |
| 13:40 | [Test defensive ownership and reject invalid structured results](../../career/project/packaged/src/test/java/com/atsj/survey/service/ManifestValidationReportTest.java) | 828 |
| 14:00 | [Test exact CSV fields staged collision and fixture cleanup](../../career/project/packaged/src/test/java/com/atsj/survey/service/ManifestValidationReportTest.java) | 829 |
| 14:20 | [Execute focused immutable validation report regression assertions](../../career/day-044/setup/05-report-tests.sh) | 830 |
| 14:40 | [Register immutable validation report regression main](../../career/project/Makefile) | 831 |
| 15:00 | [Run complete clean package and regression gate](../../career/day-044/setup/06-package-regression.sh) | 832 |
| 15:40 | [Verify twenty-six packaged entry points including report CSV export](../../career/day-044/setup/07-artifact-launch.sh) | 833 |
| 16:20 | [Inspect independent CSV readback and summary reconciliation](../../career/day-044/setup/verify-report.py) | 834 |
| 17:00 | [Handover reusable validation report and prepare remediation review](../../career/day-044/03-handover.md) | 835 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-044.md) · [Question mapping](../../interview/day-044.json).

35 new and 1168 prior assertions passed (1203 total), plus parser probe. Accepted-only report loss reproduced and corrected. Independent CSV readback verifies mixed, valid and empty physical rows and summaries; staged CREATE refuses existing targets. Twenty-six JAR entry points and exact 127 production classes verified. Stable trusted root and destination assumed; no race-safe sandbox or authentication. Learner assessment pending.
