# Bug status footer

Status reflects the current replay step, not the final state. Red is open/unverified; green appears at the verified correction step. Chips appear in the main simulator footer next to Connections, independently of the communications pane. No new message means the communications pane stays hidden, including at bug reproduction and closure steps. The Day 001 class-name problem is reproduced and corrected within step 13, so the end-of-step chip is green. Expected validation rejections are not bugs. Negative examples are intentionally isolated.

| ID | Issue | Reproduced at | Verified at | Evidence |
|---|---|---:|---:|---|
| BUG-001-A | Launcher class name mismatch | [13](https://sabareeshrao.github.io/ATSJ/#step=13&rv=5) | [13](https://sabareeshrao.github.io/ATSJ/#step=13&rv=5) | java -cp out SurveyDiagnostic succeeded in the same step |
| BUG-002-A | Primitive cannot store null | [24](https://sabareeshrao.github.io/ATSJ/#step=24&rv=5) | [27](https://sabareeshrao.github.io/ATSJ/#step=27&rv=5) | SurveyTypeChecks ran with optional: null |
| BUG-003-A | NaN accepted by validator | [35](https://sabareeshrao.github.io/ATSJ/#step=35&rv=5) | [40](https://sabareeshrao.github.io/ATSJ/#step=40&rv=5) | SurveyValidationTest passed NaN regression |
| BUG-005-A | Null record dereference | [63](https://sabareeshrao.github.io/ATSJ/#step=63&rv=5) | [68](https://sabareeshrao.github.io/ATSJ/#step=68&rv=5) | FullSurveyBatchTest passed missing record and corrected demo continued |
| BUG-006-A | Private field access | [74](https://sabareeshrao.github.io/ATSJ/#step=74&rv=5) | [76](https://sabareeshrao.github.io/ATSJ/#step=76&rv=5) | AcceptedSurveyDemo compiled and ran with getters |
| BUG-007-A | Return-type-only overload | [92](https://sabareeshrao.github.io/ATSJ/#step=92&rv=5) | [95](https://sabareeshrao.github.io/ATSJ/#step=95&rv=5) | ReturnTypeDemo compiled and ran |
| BUG-007-B | Ambiguous null overload | [92](https://sabareeshrao.github.io/ATSJ/#step=92&rv=5) | [95](https://sabareeshrao.github.io/ATSJ/#step=95&rv=5) | ExplicitNullDemo compiled and ran |
| BUG-008-A | Varargs parameter not last | [104](https://sabareeshrao.github.io/ATSJ/#step=104&rv=5) | [106](https://sabareeshrao.github.io/ATSJ/#step=106&rv=5) | VarargsOrderDemo compiled and ran |
| BUG-009-A | String passed to enum parameter | [121](https://sabareeshrao.github.io/ATSJ/#step=121&rv=5) | [123](https://sabareeshrao.github.io/ATSJ/#step=123&rv=5) | TypedSubmissionDemo compiled and ran |
| BUG-010-A | MANUAL routed to BULK | [130](https://sabareeshrao.github.io/ATSJ/#step=130&rv=5) | [132](https://sabareeshrao.github.io/ATSJ/#step=132&rv=5) | RouteStatement produced all three correct routes |
| BUG-010-B | Non-exhaustive switch expression | [134](https://sabareeshrao.github.io/ATSJ/#step=134&rv=5) | [137](https://sabareeshrao.github.io/ATSJ/#step=137&rv=5) | RouteDemo compiled and printed every route |
| BUG-011-A | Missing cross-package SourceCategory import | [152](https://sabareeshrao.github.io/ATSJ/#step=152&rv=5) | [155](https://sabareeshrao.github.io/ATSJ/#step=155&rv=5) | PackageDemo compiled and printed SUR-701 | BULK | HIGH and MANUAL after explicit imports |
| BUG-011-B | CLI attempted package-private RoutePolicy access | [153](https://sabareeshrao.github.io/ATSJ/#step=153&rv=5) | [155](https://sabareeshrao.github.io/ATSJ/#step=155&rv=5) | PackageDemo compiled and ran via the public RoutingService facade; internal policy remains package-private |
| BUG-012-A | Uncaught input failure aborts remaining rows | [163](https://sabareeshrao.github.io/ATSJ/#step=163&rv=5) | [171](https://sabareeshrao.github.io/ATSJ/#step=171&rv=5) | IntakeDemo processed rows 0–2, including SUR-802; Attempted=3 Accepted=1 Rejected=2; exit 0 |
| BUG-012-B | Caller ignores declared checked SurveyInputException | [168](https://sabareeshrao.github.io/ATSJ/#step=168&rv=5) | [171](https://sabareeshrao.github.io/ATSJ/#step=171&rv=5) | IntakeDemo compiled with targeted catch and ran with exit 0 |
| BUG-013-A | Map.put silently overwrites an existing survey | [180](https://sabareeshrao.github.io/ATSJ/#step=180&rv=5) | [187](https://sabareeshrao.github.io/ATSJ/#step=187&rv=5) | OverwriteRegistryDraft changed 10 to 99 (exit 1); RegistryDemo duplicate=false, stored count=10 and correct insertion order (exit 0) |

| BUG-014-A | Inherited reference equality treats identical metadata as different values | [197](https://sabareeshrao.github.io/ATSJ/#step=197&rv=5) | [202](https://sabareeshrao.github.io/ATSJ/#step=202&rv=5) | EqualityDemo same metadata=false / distinct values=2 / exit 1; corrected true / 1 / exit 0 |

| BUG-015-A | Concrete registry not declared to implement its new interface | [217](https://sabareeshrao.github.io/ATSJ/#step=217&rv=5) | [219](https://sabareeshrao.github.io/ATSJ/#step=219&rv=5) | Compiler incompatible types, exit 1; corrected compile and RegistryInterfaceDemo exit 0, totals 0/30/32 |

| BUG-016-A | Default split discards the present empty final TSV field | [232](https://sabareeshrao.github.io/ATSJ/#step=232&rv=5) | [240](https://sabareeshrao.github.io/ATSJ/#step=240&rv=5) | Initial probe INVALID_COLUMN_COUNT / exit 1; corrected INVALID_NUMERIC_FIELD and numeric cause true / exit 0 |
