# ATSJ-007 — Overloaded submission API
Keep SurveyRecord, AcceptedSurvey and previous validators unchanged.
A submission contains one AcceptedSurvey and a source label.
If omitted, source defaults to MANUAL. An explicit source must be non-null and non-blank.
Never invent missing coordinates or numeric survey metadata.
Provide one-argument and two-argument constructors and prepare methods.
Use isolated overload-resolution fixtures, then run regression suites.
