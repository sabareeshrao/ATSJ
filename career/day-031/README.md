# Day 031 — BigDecimal and exact decimal survey cost estimates

Roadmap P01 / M07 deepened; verified milestone count unchanged. 22 substantive actions, steps 543–564. Brief English mentor notes; detailed mentor upgrade pending.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define exact survey estimate and rounding contracts](../../career/day-031/01-contract.md) | 543 |
| 09:20 | [Compare binary floating point with decimal representation](../../career/project/packaged/fixtures/decimal/DecimalPrecisionProbe.java) | 544 |
| 09:40 | [Execute decimal construction comparison and rounding examples](../../career/day-031/setup/01-decimal-probe.sh) | 545 |
| 10:00 | [Build the premature per-line rounding defect probe](../../career/project/packaged/fixtures/decimal/PrematureRoundProbe.java) | 546 |
| 10:20 | [Reproduce the one-cent overestimate from premature rounding](../../career/day-031/setup/02-premature-rounding.sh) | 547 |
| 10:40 | [Validate and normalize exact six-place cost rates](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyCostRates.java) | 548 |
| 11:00 | [Model exact cost components and derive a rounded USD estimate](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyCostEstimate.java) | 549 |
| 11:20 | [Accumulate image and decimal-gigabyte costs without primitive overflow](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyCostEstimator.java) | 550 |
| 11:40 | [Exercise the corrected production estimator with two half-cent lines](../../career/project/packaged/fixtures/decimal/ExactBatchProbe.java) | 551 |
| 12:00 | [Verify the exact batch estimate and close the rounding defect](../../career/day-031/setup/03-exact-correction.sh) | 552 |
| 13:00 | [Integrate exact cost estimation into accepted manifest review](../../career/project/packaged/src/main/java/com/atsj/survey/cli/CostEstimateDemo.java) | 553 |
| 13:20 | [Execute manifest estimates with fractional and zero rates](../../career/day-031/setup/04-cost-demo.sh) | 554 |
| 13:40 | [Test rate canonical equality validation and precision rejection](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyCostEstimatorTest.java) | 555 |
| 14:00 | [Test exact arithmetic and midpoint rounding boundaries](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyCostEstimatorTest.java) | 556 |
| 14:20 | [Test large totals duplicate retention ownership and empty estimates](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyCostEstimatorTest.java) | 557 |
| 14:40 | [Test manifest pricing parity and unchanged source registry](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyCostEstimatorTest.java) | 558 |
| 15:00 | [Register exact cost estimation assertions in the package gate](../../career/project/Makefile) | 559 |
| 15:20 | [Execute focused decimal cost regression assertions](../../career/day-031/setup/05-cost-tests.sh) | 560 |
| 15:40 | [Run all regression assertions and rebuild the executable archive](../../career/day-031/setup/06-package-regression.sh) | 561 |
| 16:00 | [Verify thirteen archive entry points and exact production class membership](../../career/day-031/setup/07-artifact-launch.sh) | 562 |
| 16:20 | [Practice scale arithmetic rounding defects and cost estimation independently](../../career/day-031/02-practice.md) | 563 |
| 17:00 | [Handover exact cost estimation and prepare structured reference validation](../../career/day-031/03-handover.md) | 564 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-031.md) · [Question mapping](../../interview/day-031.json).

43 new and 700 prior assertions passed (743 total), plus parser probe. Premature rounding reproduced and corrected. Exact decimal conversion, scale normalization, rounded estimates, overflow-sized aggregate cost, and registry preservation verified. Thirteen JAR entry points and exact 72 production classes verified. Learner assessment pending.
