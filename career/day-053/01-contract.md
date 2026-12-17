# ATSJ-053 — Operator review workflow
Provide one local entry point for intake, advance, inspect and verified audit. Reuse existing manifest validation, prioritized remediation, immutable session, command application, canonical lineage, ancestry verifier and CSV publisher. The caller retains the root and tip fingerprints outside the entry directory.
- Intake publishes only an exact fingerprint-named root in an existing directory; no implicit replacement. Inspection resolves the named tip and proves complete ancestry before reporting review state.
- Advance verifies the retained root and tip before reading command input; decline a full depth budget and all failed or empty batches. Verify candidate ancestry before CREATE-only successor publication.
- Audit exports only verified session history, with the original issue evidence and all accepted decisions. Do not modify input artifacts or claim a repair.
- Rejections publish no new entry or audit. Exact existing paths are not overwritten. Local reference proof, not global head, authorization, symlink confinement or a transaction under concurrent filesystem changes.
