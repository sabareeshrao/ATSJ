# Day 040 — Immutable artifact receipts and digest provenance

Roadmap P01 / M07 deepened; verified milestone count unchanged. 20 substantive actions, steps 736–755. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define immutable artifact receipt and local observation provenance](../../career/day-040/01-contract.md) | 736 |
| 09:20 | [Construct separate size and digest observation defect fixture](../../career/project/packaged/fixtures/receipt/TwoPassReceiptDefectProbe.java) | 737 |
| 09:40 | [Reproduce a receipt combining different file versions](../../career/day-040/setup/01-two-pass-defect.sh) | 738 |
| 10:00 | [Refactor SHA-256 into one-pass byte count and digest measurement](../../career/day-040/02-single-pass-measurement.patch) | 739 |
| 10:20 | [Define immutable receipt record and validate metadata fields](../../career/project/packaged/src/main/java/com/atsj/survey/domain/ArtifactReceipt.java) | 740 |
| 10:40 | [Observe receipt through injected Clock and compare independent match flags](../../career/project/packaged/src/main/java/com/atsj/survey/service/ArtifactReceiptService.java) | 741 |
| 11:00 | [Expose structured observation and explicit expected receipt verification CLI](../../career/project/packaged/src/main/java/com/atsj/survey/cli/ArtifactReceiptDemo.java) | 742 |
| 11:20 | [Independently validate printed receipt fields and measured digest](../../career/day-040/setup/verify-receipt.py) | 743 |
| 11:40 | [Verify coherent corrected count and digest for changed fixture](../../career/day-040/setup/02-coherent-measurement.sh) | 744 |
| 12:00 | [Observe actual ZIP receipt and verify original against retained metadata](../../career/day-040/setup/03-observe-archive.sh) | 745 |
| 13:00 | [Distinguish filename mismatch same-size mutation and changed file length](../../career/day-040/setup/04-verify-mismatches.sh) | 746 |
| 13:20 | [Test immutable receipt equality fixed clock and single-pass measurement](../../career/project/packaged/src/test/java/com/atsj/survey/service/ArtifactReceiptTest.java) | 747 |
| 13:40 | [Test three distinct mismatch dimensions and preservation of expected value](../../career/project/packaged/src/test/java/com/atsj/survey/service/ArtifactReceiptTest.java) | 748 |
| 14:00 | [Test receipt field validation and isolated cleanup](../../career/project/packaged/src/test/java/com/atsj/survey/service/ArtifactReceiptTest.java) | 749 |
| 14:20 | [Execute focused immutable receipt and measurement regression assertions](../../career/day-040/setup/05-receipt-tests.sh) | 750 |
| 14:40 | [Register artifact receipt regression main](../../career/project/Makefile) | 751 |
| 15:00 | [Run complete clean regression and rebuild production archive](../../career/day-040/setup/06-package-regression.sh) | 752 |
| 15:40 | [Verify twenty-two JAR entry points and packaged receipt observation](../../career/day-040/setup/07-artifact-launch.sh) | 753 |
| 16:20 | [Practice immutable metadata and mismatch interpretation](../../career/day-040/03-practice.md) | 754 |
| 17:00 | [Handover immutable artifact receipts and prepare versioned receipt codec](../../career/day-040/04-handover.md) | 755 |

[Independent practice](03-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-040.md) · [Question mapping](../../interview/day-040.json).

34 new and 1040 prior assertions passed (1074 total), plus parser probe. Split observation defect reproduced and corrected. Independent receipt field parity and three distinct mismatch flags verified; twenty-two JAR entry points and exact 103 production classes verified. Local provenance is not authentication; stable input and independently trusted expected receipt required. Learner assessment pending.
