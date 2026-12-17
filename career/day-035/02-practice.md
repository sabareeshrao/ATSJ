# Independent practice
1. Compare StringJoiner, String.join and Collectors.joining for an empty list and a list of three labels. Explain why delimiter management is not field serialization.
2. Reproduce the naive CSV column-count defect. Add identifiers containing commas, quotes, CR/LF, tabs, Unicode and literal backslashes. Verify exact fields with an independent CSV reader; do not split quoted CSV by comma or physical line.
3. Export ordinary, filtered and header-only manifests. Verify the fixed header and exact numeric fields, no footer, row order and immutable registry. Sum the decoded boundary bytes independently without narrowing to long.
4. Explain why this lossless machine CSV is not a spreadsheet-safe format and why a separate spreadsheet policy or streaming file export would require different contracts.
