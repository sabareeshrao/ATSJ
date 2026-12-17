# Day 052 — Bounded multi-generation ancestry walk and missing-parent diagnostics

Roadmap P01 / M07 deepened; 365-day accelerated schedule retained. 21 substantive actions, steps 978–998. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define trusted-tip-to-root verification and diagnostic contract](../../career/day-052/01-contract.md) | 978 |
| 09:20 | [Reproduce one-edge-only acceptance gap with a missing older ancestor](../../career/day-052/setup/01-prepare-incomplete.sh) | 979 |
| 09:40 | [Represent a bounded resolver and immutable complete or rejected result](../../career/project/packaged/src/main/java/com/atsj/survey/service/RemediationAncestry.java) | 980 |
| 10:00 | [Resolve only exact SHA-256 names and distinguish absent bytes from read errors](../../career/project/packaged/src/main/java/com/atsj/survey/service/RemediationAncestry.java) | 981 |
| 10:20 | [Walk from tip to trusted root using inclusive depth budget](../../career/project/packaged/src/main/java/com/atsj/survey/service/RemediationAncestry.java) | 982 |
| 10:50 | [Expose complete ancestry verification and typed CLI diagnostics](../../career/project/packaged/src/main/java/com/atsj/survey/cli/RemediationAncestryDemo.java) | 983 |
| 11:20 | [Compile ancestry verification service and operator CLI](../../career/day-052/setup/02-compile.sh) | 984 |
| 11:40 | [Verify complete two-edge history sibling branch and zero-edge root](../../career/day-052/setup/03-resolve-chain.sh) | 985 |
| 12:00 | [Reject missing ancestor depth exhaustion substituted content and wrong anchors](../../career/day-052/setup/04-rejections.sh) | 986 |
| 13:00 | [Write independent whole-envelope ancestry and generation-order oracle](../../career/day-052/setup/verify-walk.py) | 987 |
| 13:20 | [Compare full CLI output against independent ancestry oracle](../../career/day-052/setup/05-independent-oracle.sh) | 988 |
| 13:40 | [Test successful ancestry rejected suffixes and anchor failures](../../career/project/packaged/src/test/java/com/atsj/survey/service/RemediationAncestryTest.java) | 989 |
| 14:10 | [Test 128-edge boundary and exact-name file resolver](../../career/project/packaged/src/test/java/com/atsj/survey/service/RemediationAncestryTest.java) | 990 |
| 14:40 | [Reproduce test compilation ambiguity from colliding wildcard imports](../../career/day-052/setup/06-ancestry-tests.sh) | 991 |
| 14:55 | [Correct ambiguous test imports with explicit nested types](../../career/project/packaged/src/test/java/com/atsj/survey/service/RemediationAncestryTest.java) | 992 |
| 15:10 | [Execute corrected ancestry regression including exact upper bound](../../career/day-052/setup/06-ancestry-tests.sh) | 993 |
| 15:35 | [Register ancestry regression with existing Java suite](../../career/project/Makefile) | 994 |
| 15:45 | [Run clean package with complete regression coverage](../../career/day-052/setup/07-package-regression.sh) | 995 |
| 16:10 | [Verify packaged ancestry workflow success rejection and class inventory](../../career/day-052/setup/08-artifact-launch.sh) | 996 |
| 16:35 | [Independently reason about partial ancestry and bounded lookups](../../career/day-052/02-practice.md) | 997 |
| 17:00 | [Handover complete local ancestry verification and plan operator integration](../../career/day-052/03-handover.md) | 998 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-052.md) · [Question mapping](../../interview/day-052.json). Q2014 revisited (not new coverage).

39 new and 1580 prior assertions passed (1619 total), plus parser probe. Complete ancestry proves both exact retained anchors and every single-batch edge. Missing root, depth limit, replaced bytes and wrong anchors reject; malformed bytes and unrelated I/O fail closed. Independent digest oracle verifies report ordering and exact accepted decisions; 128-edge hard limit verified. Packaged CLI success and rejection run; exact 182 production classes. Existing single-edge checker remains correct; the new workflow closes the partial-verification gap. Learner assessment pending.
