# ATSJ-004 — Batch survey validation
Reuse SurveyValidator from Day 003.
Process a sample sequence of image counts.
Other metadata uses known valid fixtures: bytes=0, latitude=0, longitude=0.
Report accepted and rejected counts and the first invalid index.
Empty batches return zero totals and index -1.
Scope: local count-focused batch experiment; full survey records come later.
