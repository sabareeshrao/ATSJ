# Day 039 — SHA-256 artifact integrity and streaming digest verification

Roadmap P01 / M07 deepened; verified milestone count unchanged. 20 substantive actions, steps 716–735. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define trusted expected SHA-256 and read-only verification contract](../../career/day-039/01-contract.md) | 716 |
| 09:20 | [Construct disposable same-length corruption fixture](../../career/project/packaged/fixtures/digest/SizeOnlyDefectProbe.java) | 717 |
| 09:40 | [Reproduce size-only check accepting changed ZIP](../../career/day-039/setup/01-size-defect.sh) | 718 |
| 10:00 | [Initialize SHA-256 and define canonical hex contract](../../career/project/packaged/src/main/java/com/atsj/survey/service/ArtifactSha256.java) | 719 |
| 10:20 | [Read artifact incrementally and finalize only actual bytes](../../career/project/packaged/src/main/java/com/atsj/survey/service/ArtifactSha256.java) | 720 |
| 10:40 | [Validate expected digest and return immutable comparison result](../../career/project/packaged/src/main/java/com/atsj/survey/service/ArtifactSha256.java) | 721 |
| 11:00 | [Expose hash and verify commands with explicit mismatch exit](../../career/project/packaged/src/main/java/com/atsj/survey/cli/ArtifactDigestDemo.java) | 722 |
| 11:20 | [Implement independent Python streaming digest parity check](../../career/day-039/setup/verify-digest.py) | 723 |
| 11:40 | [Calculate original ZIP digest and independently verify exact value](../../career/day-039/setup/02-digest-reference.sh) | 724 |
| 12:00 | [Verify original and reject equal-length changed ZIP against original digest](../../career/day-039/setup/03-verify-mutation.sh) | 725 |
| 13:00 | [Verify known empty and abc SHA-256 vectors independently](../../career/day-039/setup/04-known-vectors.sh) | 726 |
| 13:20 | [Test known vectors and exact chunk boundaries including final partial buffer](../../career/project/packaged/src/test/java/com/atsj/survey/service/ArtifactSha256Test.java) | 727 |
| 13:40 | [Test same-length mutation detection and immutable result fields](../../career/project/packaged/src/test/java/com/atsj/survey/service/ArtifactSha256Test.java) | 728 |
| 14:00 | [Test malformed digest rejection missing file and fixture cleanup](../../career/project/packaged/src/test/java/com/atsj/survey/service/ArtifactSha256Test.java) | 729 |
| 14:20 | [Execute focused SHA-256 digest and verification assertions](../../career/day-039/setup/05-digest-tests.sh) | 730 |
| 14:40 | [Register artifact digest regression main](../../career/project/Makefile) | 731 |
| 15:00 | [Run complete clean regression and rebuild production JAR](../../career/day-039/setup/06-package-regression.sh) | 732 |
| 15:40 | [Verify twenty-one packaged entry points and archive SHA-256 parity](../../career/day-039/setup/07-artifact-launch.sh) | 733 |
| 16:20 | [Practice digest comparison stable input and trusted expected value](../../career/day-039/02-practice.md) | 734 |
| 17:00 | [Handover streaming digest verification and prepare artifact receipt metadata](../../career/day-039/03-handover.md) | 735 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-039.md) · [Question mapping](../../interview/day-039.json).

33 new and 1007 prior assertions passed (1040 total), plus parser probe. Same-size mutation defect reproduced and corrected. Independent Java/Python digest parity, known vectors and mismatch exit verified; twenty-one JAR entry points and exact 97 production classes verified. No directly relevant original interview question; no forced mapping. Expected digest must be separately trusted and input stable. Learner assessment pending.
