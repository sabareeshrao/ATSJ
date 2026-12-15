# Independent practice — import a local manifest
Make a UTF-8 TSV with the exact five-column header, two valid rows, a duplicate, a missing last field, a count overflow, and an out-of-bounds latitude.
Predict physical line numbers, per-row error codes, accepted/rejected counts and the inventory total before running the CLI.
Run the same file twice through one importer instance in a small Java test; confirm no overwrites. Compare a header-only file with an absent file.
Use a test-only reader that throws after one valid row. Predict exception propagation, previous successful writes and whether the borrower or owner closes the reader.
Record actual commands, output and exit statuses. Do not assess mastery solely from replay completion.
