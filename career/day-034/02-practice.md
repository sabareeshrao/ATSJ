# Independent practice
1. Compare String, StringBuilder and StringBuffer with the same sequence of appends; capture an earlier toString result before another append. Explain why a per-call builder is appropriate and why synchronized individual methods do not make a shared report operation independent.
2. Reproduce stale rows and multiline identifier failures. Add new IDs containing quotes, backslashes, CR/LF, tabs, Unicode separators and ordinary Telugu or emoji. Confirm each ID remains one physical row, and distinguish a literal backslash-n from an escaped newline.
3. Render empty, ordinary, filtered and large-boundary reports. Predict each exact total and verify the footer. Confirm duplicate occurrences count appropriately and the registry is unchanged.
4. Explain the scope: a plain-text display contract is not an encoding for HTML, CSV, JSON, commands or a database. Propose a separate large-report streaming/size policy without claiming it already exists.
