# Day 018 — Java application packaging and artifact launch

Roadmap P01 / M06 deepened, previously verified status unchanged; M11 remains planned. 18 substantive actions, steps 267–284.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define an executable Java artifact and external input boundary](../../career/day-018/01-contract.md) | 267 |
| 09:20 | [Locate the archive tool and verify its actual version](../../career/day-018/setup/01-environment.sh) | 268 |
| 09:40 | [Assemble the clean production class tree into a plain JAR](../../career/day-018/setup/02-create-plain.sh) | 269 |
| 10:00 | [Inspect package-relative archive entries rather than trusting the filename](../../career/day-018/setup/03-list-plain.sh) | 270 |
| 10:20 | [Run the plain archive with an explicit classpath and main class](../../career/day-018/setup/04-classpath-launch.sh) | 271 |
| 10:40 | [Reproduce the plain archive missing-entry-point defect](../../career/day-018/setup/05-missing-main.sh) | 272 |
| 11:00 | [Read the archive manifest and identify the missing Main-Class attribute](../../career/day-018/setup/06-inspect-plain-manifest.sh) | 273 |
| 11:25 | [Add a test-gated executable package target to the existing Makefile](../../career/project/Makefile) | 274 |
| 13:00 | [Prove a failed regression prevents generation of a packaged artifact](../../career/day-018/setup/07-failed-package-gate.sh) | 275 |
| 13:30 | [Execute the full clean regression and executable JAR package build](../../career/day-018/setup/08-package.sh) | 276 |
| 14:00 | [Launch the executable JAR and verify the original failure is fixed](../../career/day-018/setup/09-launch.sh) | 277 |
| 14:20 | [Inspect the generated runnable manifest metadata](../../career/day-018/setup/10-inspect-runnable-manifest.sh) | 278 |
| 14:40 | [Compare exact production class entries and reject extra archive payload](../../career/day-018/setup/11-verify-archive.sh) | 279 |
| 15:05 | [Demonstrate why a relative input path fails outside the project directory](../../career/day-018/setup/12-relative-from-elsewhere.sh) | 280 |
| 15:25 | [Run from an unrelated directory using absolute artifact and external data paths](../../career/day-018/setup/13-absolute-from-elsewhere.sh) | 281 |
| 15:50 | [Verify packaged CLI argument, header and empty-data boundaries](../../career/day-018/setup/14-launch-boundaries.sh) | 282 |
| 16:20 | [Practice building, inspecting and launching a JAR independently](../../career/day-018/02-practice.md) | 283 |
| 17:00 | [Record packaging acceptance evidence and prepare stronger generic type contracts](../../career/day-018/03-handover.md) | 284 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-018.md) · [Question mappings](../../interview/day-018.json).

14 prior assertion-test mains, 230 assertions passed, separate parser probe passed; five archive checks and test gate passed. Runnable JAR contains 32 production class entries, no test/source/TSV payload. Mixed import 11 attempted, 4 accepted, 7 rejected, 37 images. One launch defect reproduced and corrected. Learner assessment pending.
