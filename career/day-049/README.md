# Day 049 — Strict bounded decision-command input and typed revision-aware application

Roadmap P01 / M07 deepened; verified milestone count unchanged. 20 substantive actions, steps 916–935. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define bounded versioned decision-command grammar and application barrier](../../career/day-049/01-contract.md) | 916 |
| 09:20 | [Construct invalid-row filtering defect fixture](../../career/project/packaged/fixtures/decisioncommands/FilterInvalidCommandsProbe.java) | 917 |
| 09:40 | [Reproduce mixed command file partial acceptance](../../career/day-049/setup/01-filter-defect.sh) | 918 |
| 10:00 | [Define typed parsing results and byte-bounded UTF-8 framing](../../career/project/packaged/src/main/java/com/atsj/survey/service/DecisionCommandFile.java) | 919 |
| 10:20 | [Validate canonical revision scope action actor timestamp and reason](../../career/project/packaged/src/main/java/com/atsj/survey/service/DecisionCommandFile.java) | 920 |
| 10:40 | [Gate session application on complete parse and translate conflict index to physical line](../../career/project/packaged/src/main/java/com/atsj/survey/service/DecisionCommandApplication.java) | 921 |
| 11:00 | [Expose CLI outcomes and original immutable session evidence](../../career/project/packaged/src/main/java/com/atsj/survey/cli/DecisionCommandDemo.java) | 922 |
| 11:20 | [Define independent expected CLI outcome and state trace oracle](../../career/day-049/setup/verify-commands.py) | 923 |
| 11:40 | [Verify mixed input rejects all rows and valid file publishes two decisions](../../career/day-049/setup/02-command-walkthrough.sh) | 924 |
| 12:00 | [Verify physical-line mapping for stale duplicate foreign omitted and illegal commands](../../career/day-049/setup/03-batch-conflicts.sh) | 925 |
| 13:00 | [Verify multiple row errors fatal file diagnostics and header-only no-op](../../career/day-049/setup/04-parser-diagnostics.sh) | 926 |
| 13:20 | [Test strict header UTF-8 byte bounds and accepted Unicode fields](../../career/project/packaged/src/test/java/com/atsj/survey/service/DecisionCommandFileTest.java) | 927 |
| 13:40 | [Test canonical row fields and immutable diagnostic ordering](../../career/project/packaged/src/test/java/com/atsj/survey/service/DecisionCommandFileTest.java) | 928 |
| 14:00 | [Test all-or-nothing application all conflict reasons and maximum input bounds](../../career/project/packaged/src/test/java/com/atsj/survey/service/DecisionCommandFileTest.java) | 929 |
| 14:20 | [Execute focused decision-file and application assertions](../../career/day-049/setup/05-command-tests.sh) | 930 |
| 14:40 | [Register decision-command parser and application regression main](../../career/project/Makefile) | 931 |
| 15:00 | [Run clean package with decision-command regression included](../../career/day-049/setup/06-package-regression.sh) | 932 |
| 15:40 | [Verify packaged command success and rejection with all prior entry points](../../career/day-049/setup/07-artifact-launch.sh) | 933 |
| 16:20 | [Practice physical diagnostics canonical values and typed conflict reasoning](../../career/day-049/02-practice.md) | 934 |
| 17:00 | [Handover bounded decision file and prepare canonical session restoration](../../career/day-049/03-handover.md) | 935 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-049.md) · [Question mapping](../../interview/day-049.json).

70 new and 1413 prior assertions passed (1483 total), plus parser probe. Invalid-row filtering defect reproduced and corrected. Independent oracle verifies whole-file rejection, valid applied decisions, typed file/row/batch diagnostic and physical-line mapping. Thirty-one JAR entry points and exact 165 production classes verified. No new original questions introduced; Q2119 and Q0256 revisited. The CLI starts a fresh selected session; durable restoration, concurrent publication and authenticated identity are not yet provided. Learner assessment pending.
