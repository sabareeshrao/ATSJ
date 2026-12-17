# Core acceptance matrix — current executable evidence
All original M01–M07 criteria remain in roadmap/plan.json. The audit tests the current build against selected exact markers for every milestone, not merely old evidence links. The historical tests and all assertion counts are retained.

| Milestone | Evidence rerun | Current audit |
|---|---|---|
| M01 Validation | SurveyValidationTest: boundary and nonfinite coordinate rejection | Accepted |
| M02 Batches | SurveyBatchTest, FullSurveyBatchTest: mixed, empty, null, first invalid | Accepted |
| M03 Domain invariants | AcceptedSurveyTest, JAR javap: rejected raw records, accessors, private constructor/final fields | Accepted |
| M04 Typed submissions | SubmissionTest, BatchSubmissionTest, TypedSubmissionTest: defaults, varargs, unknown category | Accepted |
| M05 Local routing | RoutePolicyTest, RoutingServiceTest: three category routes, parity and threshold 99/100 | Accepted |
| M06 Packages and build | Clean Make package, JAR exact production class-set verifier, javap public facade/internal policy | Accepted |
| M07 Core behavior | SurveyRegistryTest, SurveyInterfaceTest, SurveyUpdateEqualityTest, ManifestImportTest, SurveyNumericReviewTest, RemediationOperatorWorkflowTest, external acceptance runs | Accepted |

The full suite executed 50 test mains, 49 reporting 1,646 passing assertions; ManifestParserProbe independently records its parser diagnostics. The 190-class production archive excludes test classes and fixture/source payload. Deliberate removal of the NaN acceptance marker caused the gate to exit 1; the intact log passed. Two separately initialized workspaces produced identical three entry files and audit CSV with four decision rows.

See [raw evidence](VERIFICATION.md), [operator runbook](OPERATOR_RUNBOOK.md) and [roadmap](../../roadmap/plan.json). The gate checks selected evidence, not exhaustive code or branch coverage. It does not verify production systems, actual users or learner mastery.
