# Day 015 — Interface-based registry contract

Roadmap P01 / M07 (in progress); M06 remains in progress; M08 and M09 stay planned pending prerequisites. 16 substantive actions, steps 211–226.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Separate registry capabilities from consumers without changing the contract](../../career/day-015/01-contract.md) | 211 |
| 09:25 | [Declare a minimal read-only snapshot interface](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveySnapshotSource.java) | 212 |
| 09:55 | [Extend the read capability with full exact-ID registry operations](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyStore.java) | 213 |
| 10:25 | [Inject only the snapshot dependency through the report constructor](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyInventoryReport.java) | 214 |
| 10:55 | [Calculate inventory image total from one fresh ordered snapshot](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyInventoryReport.java) | 215 |
| 11:25 | [Wire a full-store reference and a read-only report into one caller](../../career/project/packaged/src/main/java/com/atsj/survey/cli/RegistryInterfaceDemo.java) | 216 |
| 11:50 | [Compile the client against the unadapted registry and inspect the type error](../../career/day-015/setup/01-reproduce-interface.ps1) | 217 |
| 13:00 | [Adapt the existing final registry with implements and Override annotations](../../career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java) | 218 |
| 13:25 | [Recompile and execute the interface-based registry and inventory workflow](../../career/day-015/setup/02-run-interface.ps1) | 219 |
| 14:00 | [Create a test-only fixed snapshot implementation and assertion helpers](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyInterfaceTest.java) | 220 |
| 14:30 | [Verify the full and read-only references observe the same registry state](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyInterfaceTest.java) | 221 |
| 15:00 | [Test alternate source substitution, snapshot call count and long range](../../career/project/packaged/src/test/java/com/atsj/survey/service/SurveyInterfaceTest.java) | 222 |
| 15:30 | [Compile and run the 20 interface and inventory assertions](../../career/day-015/setup/03-interface-tests.ps1) | 223 |
| 15:55 | [Re-run prior registry, equality, routing, intake and historical test suites](../../career/day-015/setup/04-regression.ps1) | 224 |
| 16:25 | [Practice type substitution and snapshot reporting independently](../../career/day-015/02-practice.md) | 225 |
| 17:00 | [Record interface adoption evidence and the next file-input assignment](../../career/day-015/03-handover.md) | 226 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-015.md) · [Question mappings](../../interview/day-015.json).

20 new and 177 previous assertions passed (197 total); pre-adaptation incompatible-type failure reproduced and corrected. One real storage implementation and one test-only read source. Local single-threaded memory, no Spring or external storage. Learner assessment pending.
