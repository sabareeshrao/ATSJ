# Day 013 — Survey registry acceptance contract
Register only AcceptedSurvey objects; invalid raw inputs still belong to the existing validated factory and external intake boundary.
Use the exact, case-sensitive survey ID as the key; no trimming or normalization is introduced.
A duplicate ID must return false and leave the original object untouched; updates are a separate future operation.
Provide direct lookup (null for a missing valid ID), reject null/blank lookup arguments, report size and preserve registration order.
Return an unmodifiable point-in-time List of immutable survey references, not the live map.
The registry is per-instance, in-memory, single-threaded; no database persistence or dispatch.
