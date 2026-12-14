# ATSJ-008 — Batch submission convenience
Support zero, one, many survey arguments and an existing SurveyRecord array.
Use MANUAL only when the source is omitted.
Validate explicit source even for empty batches. Reject null arrays separately from null records.
Preserve input order, metadata and existing single-record validation.
Return all prepared submissions or throw; no persistence or partial success response.
Keep earlier filtering import behavior separate.
