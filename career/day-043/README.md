# Day 043 — Bounded batch request manifest parsing and controlled path policy

Roadmap P01 / M07 deepened; verified milestone count unchanged. 20 substantive actions, steps 796–815. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define bounded UTF-8 TSV request manifest and trusted-root contract](../../career/day-043/01-contract.md) | 796 |
| 09:20 | [Construct naive relative resolution defect fixture](../../career/project/packaged/fixtures/batchmanifest/NaiveResolveProbe.java) | 797 |
| 09:40 | [Reproduce root escape without opening an outside artifact](../../career/day-043/setup/01-path-defect.sh) | 798 |
| 10:00 | [Model accepted and rejected physical rows as immutable types](../../career/project/packaged/src/main/java/com/atsj/survey/service/BatchRequestManifest.java) | 799 |
| 10:20 | [Bound reads and decode strict UTF-8 before parsing data rows](../../career/project/packaged/src/main/java/com/atsj/survey/service/BatchRequestManifest.java) | 800 |
| 10:40 | [Enforce controlled relative paths and reject existing symlinks](../../career/project/packaged/src/main/java/com/atsj/survey/service/BatchRequestManifest.java) | 801 |
| 11:00 | [Integrate accepted manifest rows with typed receipt batch](../../career/project/packaged/src/main/java/com/atsj/survey/cli/ReceiptManifestDemo.java) | 802 |
| 11:20 | [Independently verify physical-line ordering and reconciled totals](../../career/day-043/setup/verify-manifest-summary.py) | 803 |
| 11:40 | [Verify traversal rejection and continued processing of mixed rows](../../career/day-043/setup/02-mixed-manifest.sh) | 804 |
| 12:00 | [Verify CRLF and duplicate valid requests](../../career/day-043/setup/03-valid-manifest.sh) | 805 |
| 13:00 | [Verify empty manifest and global bad-header rejection](../../career/day-043/setup/04-empty-invalid-manifest.sh) | 806 |
| 13:20 | [Construct isolated Unicode and path-policy test fixtures](../../career/project/packaged/src/test/java/com/atsj/survey/service/BatchRequestManifestTest.java) | 807 |
| 13:40 | [Check rejection order immutable rows and line endings](../../career/project/packaged/src/test/java/com/atsj/survey/service/BatchRequestManifestTest.java) | 808 |
| 14:00 | [Verify byte and row bounds and clean test fixtures](../../career/project/packaged/src/test/java/com/atsj/survey/service/BatchRequestManifestTest.java) | 809 |
| 14:20 | [Execute focused request manifest regression assertions](../../career/day-043/setup/05-manifest-tests.sh) | 810 |
| 14:40 | [Register manifest parser regression main](../../career/project/Makefile) | 811 |
| 15:00 | [Run complete clean package and regression gate](../../career/day-043/setup/06-package-regression.sh) | 812 |
| 15:40 | [Verify twenty-five packaged entry points including manifest batch CLI](../../career/day-043/setup/07-artifact-launch.sh) | 813 |
| 16:20 | [Practice bounded manifest parsing and physical-line reconciliation](../../career/day-043/02-practice.md) | 814 |
| 17:00 | [Handover request manifest parser and prepare validation report export](../../career/day-043/03-handover.md) | 815 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-043.md) · [Question mapping](../../interview/day-043.json).

22 new and 1146 prior assertions passed (1168 total), plus parser probe. Naive path escape reproduced and corrected. Independent checks reconcile actual mixed, valid and empty physical rows and exits. Twenty-five JAR entry points and exact 120 production classes verified. Stable trusted root assumed; not a race-safe sandbox. Learner assessment pending.
