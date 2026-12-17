# Day 058 — Bounded manifest intake and independent parallel validation

21 substantive actions, steps 1091–1111. Brief English mentor notes; detailed upgrade pending. 39 new assertions, 1,759 total. M10 local reference accepted.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Specify bounded manifest snapshot and ordered publication](../../career/day-058/01-contract.md) | 1091 |
| 09:20 | [Read at most the byte limit plus one and close the owned stream](../../career/project/packaged/src/main/java/com/atsj/survey/service/BoundedManifestReader.java) | 1092 |
| 09:40 | [Decode UTF-8 strictly instead of silently replacing malformed bytes](../../career/project/packaged/src/main/java/com/atsj/survey/service/BoundedManifestReader.java) | 1093 |
| 10:00 | [Check header and enforce row and line limits](../../career/project/packaged/src/main/java/com/atsj/survey/service/BoundedManifestReader.java) | 1094 |
| 10:20 | [Reproduce completion-order collection changing encounter order](../../career/day-058/setup/CompletionOrderProbe.java) | 1095 |
| 10:45 | [Define typed file outcomes and capped parser workers](../../career/project/packaged/src/main/java/com/atsj/survey/service/ParallelManifestIntake.java) | 1096 |
| 11:10 | [Submit independent parsing tasks to a private fixed pool](../../career/project/packaged/src/main/java/com/atsj/survey/service/ParallelManifestIntake.java) | 1097 |
| 11:35 | [Collect futures in file order and distinguish worker exceptions](../../career/project/packaged/src/main/java/com/atsj/survey/service/ParallelManifestIntake.java) | 1098 |
| 12:00 | [Cancel unfinished futures and publish only after executor closure](../../career/project/packaged/src/main/java/com/atsj/survey/service/ParallelManifestIntake.java) | 1099 |
| 12:30 | [Verify exact file limits, strict decoding and close failures](../../career/project/packaged/src/test/java/com/atsj/survey/service/ParallelManifestIntakeTest.java) | 1100 |
| 13:00 | [Force two workers to overlap and finish in reverse order](../../career/project/packaged/src/test/java/com/atsj/survey/service/ParallelManifestIntakeTest.java) | 1101 |
| 13:25 | [Verify first rejected line and unexpected worker failure](../../career/project/packaged/src/test/java/com/atsj/survey/service/ParallelManifestIntakeTest.java) | 1102 |
| 13:50 | [Interrupt the caller and assert cooperative worker cancellation](../../career/project/packaged/src/test/java/com/atsj/survey/service/ParallelManifestIntakeTest.java) | 1103 |
| 14:15 | [Verify bounded intake and real local adapter publication](../../career/project/packaged/src/test/java/com/atsj/survey/service/ParallelManifestIntakeTest.java) | 1104 |
| 14:40 | [Register the file and concurrency tests in the package suite](../../career/project/Makefile) | 1105 |
| 15:00 | [Compile and run the full regression inventory](../../career/day-058/setup/package.sh) | 1106 |
| 15:25 | [Execute 39 focused file, ordering and cancellation checks](../../career/day-058/setup/focused.sh) | 1107 |
| 15:50 | [Execute independent production-JAR file consumer](../../career/day-058/setup/FileAcceptance.java) | 1108 |
| 16:10 | [Accept M10 using file and concurrency evidence](../../career/day-058/02-acceptance.md) | 1109 |
| 16:25 | [Practice predicting order and interrupting independent work](../../career/day-058/03-practice.md) | 1110 |
| 16:45 | [Hand over M10 and prepare dependency-managed build work](../../career/day-058/04-handover.md) | 1111 |

[Actual execution evidence](VERIFICATION.md) · [M10 acceptance matrix](02-acceptance.md) · [Independent practice](03-practice.md) · [Communications](../../communications/day-058.md) · [Interview questions](../../interview/day-058.json).

## Reproduce from repository root

```sh
cd career/project
sh -e ../day-058/setup/package.sh
sh ../day-058/setup/run-order-probe.sh # intentionally exits 1; run separately
sh -e ../day-058/setup/focused.sh
sh -e ../day-058/setup/accept-package.sh
```
