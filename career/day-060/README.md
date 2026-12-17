# Day 060 — Full Maven build verification, strict static checks and reproducible tooling

18 substantive actions, steps 1138–1155. Brief English mentor notes; detailed upgrade pending. 53 Make mains / 1,759 existing passing checks, 47 JUnit cases, 220 production classes. M11 verified for the tested reference.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define M11 quality acceptance criteria and preserve prior regression coverage](../../career/day-060/01-contract.md) | 1138 |
| 09:20 | [Recover successful Day 59 full-JDK Maven workflow evidence](../../career/day-060/evidence/day59-ci.log) | 1139 |
| 09:45 | [Reproduce strict compiler failure on inherited serialization warnings](../../career/day-060/setup/probe-lint.sh) | 1140 |
| 10:15 | [Add explicit serialization version declarations without changing exception behavior](../../career/day-060/exception-serial-policy.patch) | 1141 |
| 10:45 | [Enforce compiler warning failures in Maven production and test compilation](../../career/day-060/maven-compiler-lint.patch) | 1142 |
| 11:15 | [Run strict Make and independent JUnit compile and regression](../../career/day-060/setup/local-strict-check.sh) | 1143 |
| 11:50 | [Install the exact Maven distribution only after SHA-512 verification](../../career/project/tooling/bootstrap-maven.sh) | 1144 |
| 12:10 | [Reject a deliberately corrupted Maven archive before extraction](../../career/day-060/setup/probe-checksum.sh) | 1145 |
| 12:35 | [Bootstrap the checksum-verified Maven 3.9.9 distribution](../../career/day-060/evidence/bootstrap.log) | 1146 |
| 13:00 | [Require the selected Java and Maven toolchain before the build](../../career/project/tooling/verify-toolchain.sh) | 1147 |
| 13:30 | [Define independent clean rebuild and byte-level artifact comparison](../../career/project/tooling/verify-reproducible.sh) | 1148 |
| 14:00 | [Integrate pinned tooling, strict independent regressions and reproducibility in CI](../../career/day-060/ci-quality-gate.patch) | 1149 |
| 14:40 | [Verify the independent full-JDK strict build and exact production artifact](../../career/day-060/evidence/day60-ci-build.log) | 1150 |
| 15:15 | [Confirm clean offline rebuild and byte-identical Maven artifacts](../../career/day-060/evidence/day60-ci-repeat.log) | 1151 |
| 15:45 | [Provide the repeatable developer quality-build runbook](../../career/day-060/quality-build.md) | 1152 |
| 16:10 | [Reconcile all four M11 acceptance criteria against actual evidence](../../career/day-060/02-acceptance.md) | 1153 |
| 16:35 | [Practice compiler diagnosis, checksum rejection and reproducible artifact verification](../../career/day-060/03-practice.md) | 1154 |
| 16:50 | [Hand over the verified quality gate and define concurrent publication follow-up](../../career/day-060/04-handover.md) | 1155 |

[Actual execution evidence](VERIFICATION.md) · [M11 acceptance](02-acceptance.md) · [Independent practice](03-practice.md) · [Build setup](quality-build.md) · [Communications](../../communications/day-060.md) · [Interview questions](../../interview/day-060.json).
