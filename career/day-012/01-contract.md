# ATSJ-012 — Recoverable survey intake failures
Keep Day 011 packages and all existing public methods unchanged.
At the new external intake boundary, invalid source or survey metadata must produce a stable error code.
An invalid item must not stop unrelated items; no route is returned for rejected input.
Retain the original parser exception as a cause; handle only known input failures.
Do not mask unexpected runtime defects or errors; no broker or network operations today.
