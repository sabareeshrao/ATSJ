# Independent practice

1. Reproduce the negative lost-acknowledgement fixture in a disposable checkout. Explain why catching WriteFailure cannot establish rollback; verify the actual registry.
2. Run the corrected focused regression and compare matched success, header-only checked/no-write, row error, stale conflict, matched duplicate, worker failure and uncertain write receipts. For each, identify the known publication state, observed version (if present), known insert count and actual line.
3. Add an independent test with a later duplicate physical line and an ID containing a quote or a control character. Check that the receipt retains the original index and a single correctly escaped diagnostic line.
4. Explain why interruption is propagated and programming faults are not turned into business rejection. Propose a caller reconciliation step after a lost acknowledgement; do not automatically resubmit.
