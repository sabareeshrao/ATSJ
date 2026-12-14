# ATSJ-003 — Validate survey metadata
Yesterday: local Java survey fields and numeric conversions.
Rules: count > 0; bytes >= 0; latitude in [-90, 90]; longitude in [-180, 180].
Boundary values are accepted. Return the first validation error.
Scope: plain Java, no external connection.
