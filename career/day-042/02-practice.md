# Independent practice
1. Reproduce fail-fast receipt parsing with valid, unsupported-version and valid receipts. Explain why one malformed document should not abort unrelated item validation.
2. Build a mixed batch containing match, digest mismatch, invalid receipt, receipt I/O failure, invalid artifact and artifact I/O failure. Verify exact order, duplicate occurrence preservation and count reconciliation.
3. Compare valid and empty batch exit codes with a mixed batch and malformed argument list. Identify which errors become typed outcomes versus programmer errors that propagate.
4. Verify immutable outcome list and counts; explain why receipt-first validation avoids opening an artifact with an invalid expected receipt, and why this batch contract is not authentication, retries or a transaction.
