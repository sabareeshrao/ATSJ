# ATSJ-009 — Controlled source categories
New typed API accepts MANUAL, IMPORT and PARTNER only.
Omitted source defaults to MANUAL. Explicit null or blank text gives INVALID_SOURCE. Unknown or incorrectly cased text gives UNKNOWN_SOURCE.
The external text boundary uses exact enum names; no silent trimming or case normalization.
Keep earlier free-text APIs and source files unchanged.
Preserve strict batch order, numeric validation and empty/null distinctions.
