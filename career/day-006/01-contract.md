# ATSJ-006 — Accepted survey contract
Keep SurveyRecord as the raw input type; invalid input must remain representable.
Add AcceptedSurvey with private final fields, read-only accessors and controlled construction.
Reject invalid records using existing validation status codes.
Expose average bytes as an operation on accepted data.
Collect accepted objects in input order; return a compact array with no null padding.
Preserve all previous code and regression cases.
