# Day 041 — Versioned artifact receipt encoding and strict bounded parsing

Roadmap P01 / M07 deepened; verified milestone count unchanged. 20 substantive actions, steps 756–775. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define versioned canonical UTF-8 receipt grammar and byte bound](../../career/day-041/01-contract.md) | 756 |
| 09:20 | [Construct duplicate-field overwrite defect fixture](../../career/project/packaged/fixtures/receiptcodec/DuplicateReceiptProbe.java) | 757 |
| 09:40 | [Reproduce silent duplicate field overwrite](../../career/day-041/setup/01-duplicate-defect.sh) | 758 |
| 10:00 | [Encode canonical v1 UTF-8 lines with explicit byte bound](../../career/project/packaged/src/main/java/com/atsj/survey/service/ArtifactReceiptCodec.java) | 759 |
| 10:20 | [Decode strictly and enforce version structure and canonical values](../../career/project/packaged/src/main/java/com/atsj/survey/service/ArtifactReceiptCodec.java) | 760 |
| 10:40 | [Read bounded receipt bytes and publish through shared staging policy](../../career/project/packaged/src/main/java/com/atsj/survey/service/ArtifactReceiptCodec.java) | 761 |
| 11:00 | [Expose file-based observation and verification with artifact destination protection](../../career/project/packaged/src/main/java/com/atsj/survey/cli/ArtifactReceiptFileDemo.java) | 762 |
| 11:20 | [Implement independent canonical v1 receipt and artifact parity verification](../../career/day-041/setup/verify-receipt-v1.py) | 763 |
| 11:40 | [Reject duplicate receipt before attempting artifact access](../../career/day-041/setup/02-strict-correction.sh) | 764 |
| 12:00 | [Publish versioned ZIP receipt and independently verify its exact fields](../../career/day-041/setup/03-v1-observation.sh) | 765 |
| 13:00 | [Reject changed artifact and self-overwrite while verifying receipt replacement](../../career/day-041/setup/04-codec-rejections.sh) | 766 |
| 13:20 | [Test exact canonical Unicode bytes and immutable round trip](../../career/project/packaged/src/test/java/com/atsj/survey/service/ArtifactReceiptCodecTest.java) | 767 |
| 13:40 | [Test unsupported version malformed structure and noncanonical values](../../career/project/packaged/src/test/java/com/atsj/survey/service/ArtifactReceiptCodecTest.java) | 768 |
| 14:00 | [Test 4096-byte bound and staged receipt file publication](../../career/project/packaged/src/test/java/com/atsj/survey/service/ArtifactReceiptCodecTest.java) | 769 |
| 14:20 | [Execute focused versioned receipt codec assertions](../../career/day-041/setup/05-codec-tests.sh) | 770 |
| 14:40 | [Register canonical receipt codec regression main](../../career/project/Makefile) | 771 |
| 15:00 | [Run complete clean regression and rebuild production archive](../../career/day-041/setup/06-package-regression.sh) | 772 |
| 15:40 | [Verify twenty-three packaged entry points and v1 receipt file from JAR](../../career/day-041/setup/07-artifact-launch.sh) | 773 |
| 16:20 | [Practice versioned grammar UTF-8 boundaries and strict rejection](../../career/day-041/02-practice.md) | 774 |
| 17:00 | [Handover strict receipt codec and prepare batch validation](../../career/day-041/03-handover.md) | 775 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-041.md) · [Question mapping](../../interview/day-041.json).

38 new and 1074 prior assertions passed (1112 total), plus parser probe. Duplicate key overwrite reproduced and corrected; independent canonical receipt round-trip and strict bound and malformed-data checks verified. Twenty-three JAR entry points and exact 105 production classes verified. Receipt metadata requires independent trust, no path-race or multi-file transaction guarantee. Learner assessment pending.
