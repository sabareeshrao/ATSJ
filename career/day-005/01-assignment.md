# ATSJ-005 — Full survey record modelling
Replace count-only batches with records carrying id, count, bytes, latitude and longitude.
An absent record is MISSING_RECORD; a null or blank ID is INVALID_ID.
Reuse SurveyValidator for numeric metadata.
Return named accepted/rejected totals and first invalid index.
An empty array is valid; a null array is a caller error.
