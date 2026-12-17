# Criteria trace before formal decision
| ID | Original scope | Current reference evidence |
|---|---|---|
| M01 | Invalid numeric and coordinate metadata, including NaN/infinity | SurveyValidationTest and current audit marker |
| M02 | Mixed, empty and invalid batches; counts and first-invalid index | SurveyBatchTest and FullSurveyBatchTest |
| M03 | Controlled immutable accepted-domain construction and accessors | AcceptedSurveyTest and javap visibility |
| M04 | Typed defaults, varargs, categories and unknown-source rejection | SubmissionTest, BatchSubmissionTest, TypedSubmissionTest |
| M05 | All local routes, switch correction and inclusive threshold | RoutePolicyTest and RoutingServiceTest |
| M06 | Packages, visibility and documented build/test boundaries | Make package, exact class-set check, javap |
| M07 | Collections, equality, interfaces, errors, local I/O and representative edges | Registry, interface, equality, manifest, numeric and operator tests |
The Day 54 matrix maps these same criteria to exact test markers. The formal gate checks status, linked files, full phase IDs, current audit rows and current inventory; it does not measure code coverage or replace the underlying assertions.
