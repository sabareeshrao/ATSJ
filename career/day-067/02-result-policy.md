# Stable application result

Project every typed receipt to an independently named status, explicit publication state, known/unknown committed inserts and registry total, a typed detail, and an operator action. The result never retains the receipt, its Throwable, a file Path, adapter data payload, or uncontrolled exception message.

| Status | Detail | Action |
|---|---|---|
| APPLIED / EMPTY | Optional observed version | NONE |
| ROW_REJECTED | Physical line and code | NONE |
| BUSINESS_REJECTED | Physical line, reason, ID and optional observed version | NONE |
| STALE | Expected and actual versions | REFRESH_AND_DECIDE |
| FILE_REJECTED | File validation code | NONE |
| READ_FAILURE / WORKER_FAILURE | Infrastructure code | NONE |
| WRITE_UNCERTAIN | No detail; counts unknown | RECONCILE_BEFORE_RETRY |

Absence is not zero: unknown counts stay absent; known no-publication is zero committed inserts. Unconditional historic empty may lack a registry total and version. Existing receipt types and checked causes remain available to trusted service consumers. The stable result is an application value, not a finalized JSON or database schema. Future adapters own serialization and policy.
