# Day 056 — Mixed stable-ID registry batch and ordered all-or-nothing publication

17 substantive actions, steps 1053–1069. Brief English mentor notes; detailed upgrade pending. 36 new assertions, 1,682 total. M08 local collection registry accepted.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define the mixed registry batch contract](../../career/day-056/01-contract.md) | 1053 |
| 09:20 | [Reproduce partial publication from naive per-item registration](../../career/day-056/setup/NaiveBatchProbe.java) | 1054 |
| 09:40 | [Model explicit operations and typed batch results](../../career/project/packaged/src/main/java/com/atsj/survey/service/BatchSurveyStore.java) | 1055 |
| 10:00 | [Delegate existing SurveyStore operations without changing their contract](../../career/project/packaged/src/main/java/com/atsj/survey/service/BatchSurveyStore.java) | 1056 |
| 10:30 | [Capture caller commands and stage a private registry copy](../../career/project/packaged/src/main/java/com/atsj/survey/service/BatchSurveyStore.java) | 1057 |
| 11:00 | [Reject repeated exact IDs and dispatch insert or replacement](../../career/project/packaged/src/main/java/com/atsj/survey/service/BatchSurveyStore.java) | 1058 |
| 11:30 | [Publish the staged delegate only after all commands pass](../../career/project/packaged/src/main/java/com/atsj/survey/service/BatchSurveyStore.java) | 1059 |
| 12:00 | [Test original interface compatibility and ordered mixed success](../../career/project/packaged/src/test/java/com/atsj/survey/service/BatchSurveyStoreTest.java) | 1060 |
| 13:00 | [Test rejection paths and unchanged accepted state](../../career/project/packaged/src/test/java/com/atsj/survey/service/BatchSurveyStoreTest.java) | 1061 |
| 13:30 | [Verify case variants, legacy updates and inventory consumer parity](../../career/project/packaged/src/test/java/com/atsj/survey/service/BatchSurveyStoreTest.java) | 1062 |
| 14:00 | [Register the new regression main in the existing suite](../../career/project/Makefile) | 1063 |
| 14:30 | [Build clean package and run all configured regressions](../../career/day-056/setup/package.sh) | 1064 |
| 15:00 | [Execute focused mixed-registry checks and close prefix defect](../../career/day-056/setup/focused.sh) | 1065 |
| 15:30 | [Verify packaged consumer uses accepted registry state only](../../career/day-056/setup/BatchRegistryAcceptance.java) | 1066 |
| 16:00 | [Accept M08 against actual collection registry criteria](../../career/day-056/02-acceptance.md) | 1067 |
| 16:15 | [Practice independent staged publication and collection reasoning](../../career/day-056/03-practice.md) | 1068 |
| 16:30 | [Hand over M08 accepted registry and next adapter boundary](../../career/day-056/04-handover.md) | 1069 |

[Actual execution evidence](VERIFICATION.md) · [M08 acceptance matrix](02-acceptance.md) · [Independent practice](03-practice.md) · [Communications](../../communications/day-056.md) · [Interview questions](../../interview/day-056.json).

## Reproduce from repository root

```sh
cd career/project
sh -e ../day-056/setup/package.sh
sh ../day-056/setup/run-naive.sh # intentionally exits 1; run separately
sh -e ../day-056/setup/focused.sh
sh -e ../day-056/setup/accept-package.sh
```
