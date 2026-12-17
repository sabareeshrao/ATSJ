# Exit and output policy

| Code | Meaning |
|---:|---|
| 0 | Applied or checked empty |
| 2 | Invalid CLI shape/path syntax/version; stderr usage; no seed |
| 3 | Row, file or business rejection |
| 4 | Stale token — refresh and decide, never retry automatically |
| 5 | Read or worker infrastructure failure |
| 6 | Unknown write acknowledgement — reconcile before retry |
| 130 | Caller interruption; interrupt flag restored |

Receipt lines retain exact Day 64 semantics and are tagged SEED or INTAKE. A separately labelled LOCAL snapshot records the observed coherent state on known outcomes only; it never fills unknown values in the receipt. Unknown publication prints no snapshot for that phase. Unexpected programming/capability faults propagate, not converted to false validation failures. No raw file paths or exception messages are emitted by expected application failure handling.
