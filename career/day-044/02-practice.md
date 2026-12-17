# Independent practice
1. Run the mixed manifest and count rejected rows, matches, mismatch and each failure. Match each CSV record to its original physical line (header is line 1).
2. Explain why an empty comparison cell means unavailable, whereas false means the measurement was performed and failed. Inspect the mismatch flags.
3. Run all-valid and header-only reports; derive counts with Python's CSV reader and compare the CLI summary.
4. Attempt publication to an existing path; inspect the unchanged original and prove no staging file remains. Run malformed header input and verify no report was created.
5. Explain why structured stable codes are useful for programmatic consumers and why raw exception strings and paths are excluded. Describe how parsing, report construction, formatting and CLI have different reasons to change.
