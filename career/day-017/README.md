# Day 017 — Repeatable project build and test workflow

Roadmap P01 / M06 scoped acceptance verified; all seven P01 milestone items verified, not entire curriculum or learner mastery. M11 planned. 19 substantive actions, steps 248–266.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define the repeatable project build and test contract](../../career/day-017/01-contract.md) | 248 |
| 09:20 | [Inspect actual JDK, compiler and GNU Make availability](../../career/day-017/setup/01-environment.sh) | 249 |
| 09:40 | [Declare tool commands, source sets and isolated classpaths](../../career/project/Makefile) | 250 |
| 10:00 | [Implement clean compilation with distinct production, test and historical roots](../../career/project/Makefile) | 251 |
| 10:20 | [Reproduce the unsupported release flag in the modular reference compiler](../../career/day-017/setup/02-release-probe.sh) | 252 |
| 10:40 | [Select JDK 21 source and target flags and prove compilation](../../career/project/Makefile) | 253 |
| 11:00 | [Maintain an explicit inventory of packaged test entry points](../../career/project/Makefile) | 254 |
| 11:20 | [Construct the initial packaged test target and inspect shell sequencing](../../career/project/Makefile) | 255 |
| 11:40 | [Reproduce a false-success test build using a controlled missing-class entry](../../career/day-017/setup/02b-failure-probe.sh) | 256 |
| 13:00 | [Make the packaged test recipe fail fast with explicit shell error handling](../../career/project/Makefile) | 257 |
| 13:20 | [Repeat the missing-class probe and verify corrected failure propagation](../../career/day-017/setup/02c-fixed-probe.sh) | 258 |
| 13:40 | [Configure historical test execution and aggregate the complete test target](../../career/project/Makefile) | 259 |
| 14:00 | [Execute all configured packaged tests in the isolated classpath](../../career/day-017/setup/03-packaged.sh) | 260 |
| 14:20 | [Execute all eight historical test entry points separately](../../career/day-017/setup/04-historical.sh) | 261 |
| 14:40 | [Run the actual manifest using only the rebuilt production classpath](../../career/day-017/setup/05-demo.sh) | 262 |
| 15:05 | [Verify stale output removal, isolated artifacts and safe cleanup](../../career/day-017/setup/06-clean-rebuild.sh) | 263 |
| 15:40 | [Execute the default build and all regressions from a clean state](../../career/day-017/setup/07-full-build.sh) | 264 |
| 16:15 | [Practice clean rebuild, failure diagnosis and test registration independently](../../career/day-017/02-practice.md) | 265 |
| 17:00 | [Record build tooling acceptance and prepare application packaging](../../career/day-017/03-handover.md) | 266 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-017.md) · [Question mappings](../../interview/day-017.json).

14 assertion-test mains, 230 previous assertions passed, separate parser probe passed; nine filesystem checks passed. Two build issues corrected. POSIX Make with JDK21; no dependency manager yet. Learner assessment pending.
