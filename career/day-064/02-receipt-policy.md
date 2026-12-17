# Publication-state and receipt policy

| Outcome | Publication | Committed inserts | Known registry total |
|---|---|---|---|
| Valid nonempty applied | COMMITTED | Actual applied count | Actual result |
| Header-only unconditional | NO_PUBLICATION | 0 | Absent (no store call) |
| Header-only conditional, matched | NO_PUBLICATION | 0 | Actual result, with version |
| Row/file invalid, stale, business rejected, read/worker failure | NO_PUBLICATION | 0 | Absent |
| Checked write failure | UNKNOWN | Absent | Absent |

The receipt retains the underlying applied/rejected/stale value or checked failure. File diagnostics have no reliable data line; row and store-index diagnostics carry exact physical lines. A versioned matched rejection carries the observed version, not a new generation. An interrupted caller still receives InterruptedException. Runtime programming faults are not silently recast as known rejection.

The formatter emits one line with structured status, publication, committed inserts, known total and typed details. Unknown fields are spelled UNKNOWN. Escape text including control characters; never include exception messages, paths, or stack traces in this operator string. Trusted diagnostic code can inspect the original exception. No invocation retries.
