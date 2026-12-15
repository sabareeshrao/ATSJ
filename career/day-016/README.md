# Day 016 — Safe local manifest file input

Roadmap P01 / M07 verified within defined scope; M06 remains in progress; M08 and M09 remain planned pending prerequisites. 21 substantive actions, steps 227–247.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define a restricted local UTF-8 manifest contract and failure boundaries](../../career/day-016/01-contract.md) | 227 |
| 09:20 | [Prepare a mixed TSV fixture with real accepted and rejected physical rows](../../career/project/packaged/fixtures/manifest/mixed.tsv) | 228 |
| 09:45 | [Convert a row into typed raw metadata and preserve numeric parsing errors](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java) | 229 |
| 10:05 | [Reuse domain validation before creating an immutable accepted survey](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java) | 230 |
| 10:25 | [Build a focused probe for a present but empty last column](../../career/project/packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java) | 231 |
| 10:45 | [Run the initial parser probe and capture its actual semantic failure](../../career/day-016/setup/01-reproduce-parser.ps1) | 232 |
| 11:05 | [Preserve trailing empty columns with an explicit negative split limit](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java) | 233 |
| 11:25 | [Model an immutable physical-line outcome with a stable result code](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestRowOutcome.java) | 234 |
| 11:45 | [Return an immutable ordered outcome list and derived batch counts](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImportResult.java) | 235 |
| 13:00 | [Inject the store and open an owned UTF-8 BufferedReader safely](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java) | 236 |
| 13:30 | [Validate the exact header and iterate physical lines until EOF](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java) | 237 |
| 14:00 | [Register valid rows once and convert checked row failures to diagnostics](../../career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java) | 238 |
| 14:25 | [Wire the local path argument, row output and file-level exit handling](../../career/project/packaged/src/main/java/com/atsj/survey/cli/ManifestImportDemo.java) | 239 |
| 14:50 | [Execute corrected parser, mixed manifest, empty manifest and file failures](../../career/day-016/setup/02-run-manifest.ps1) | 240 |
| 15:10 | [Define parser boundary assertions and a controlled failing-reader test fixture](../../career/project/packaged/src/test/java/com/atsj/survey/service/ManifestImportTest.java) | 241 |
| 15:30 | [Verify actual file outcomes, Unicode ID, order, immutability and repeat import](../../career/project/packaged/src/test/java/com/atsj/survey/service/ManifestImportTest.java) | 242 |
| 15:50 | [Test file-level failures, temporary malformed bytes, and borrowed-reader ownership](../../career/project/packaged/src/test/java/com/atsj/survey/service/ManifestImportTest.java) | 243 |
| 16:10 | [Compile and execute the 33 manifest parsing and resource assertions](../../career/day-016/setup/03-manifest-tests.ps1) | 244 |
| 16:30 | [Re-run the complete previous packaged and historical Java regression suite](../../career/day-016/setup/04-regression.ps1) | 245 |
| 16:45 | [Practice manifest import, diagnostics and recovery independently](../../career/day-016/02-practice.md) | 246 |
| 17:00 | [Record file-intake acceptance evidence and prepare the next build workflow](../../career/day-016/03-handover.md) | 247 |

[Independent practice](02-practice.md) · [Actual execution evidence](VERIFICATION.md) · [Communications](../../communications/day-016.md) · [Question mappings](../../interview/day-016.json).

33 new and 197 previous assertions passed (230 total). Mixed manifest: 11 attempted, 4 accepted, 7 rejected, 37 images. Trusted local restricted UTF-8 TSV only; per-row writes are non-atomic on late I/O failure. Learner assessment pending.
