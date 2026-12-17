# Day 061 — scoped concurrent registry acceptance

| Requirement | Observed evidence |
|---|---|
| Reproduce the old adapter's concurrent-use limitation | Strict focused test before correction failed at round 0: both batches reported Applied total 130; expected 132 distinct records, actual 130. |
| Atomic competing batches and ordering | 64 disjoint batch races; both complete ordered command groups publish and report totals 130 and 132. |
| Duplicate conflict and all-or-nothing failure | 64 competing batches for same ID; one winner, other ALREADY_REGISTERED at index 1; rejected prefix absent. |
| Preserve legacy single operations | 64 register/batch and 64 update/batch races; no lost accepted writes; original order retained. |
| Consistent independent snapshots | 1,024 paired replacements and 2,048 reader-loop snapshots, plus controlled first-commit snapshot; no mixed generation; generation 1 retained; final generation 1025; unmodifiable prior snapshot. |
| Preserve application boundary | Two concurrently accepted intake submissions through unchanged LocalSurveyBatchAdapter and SurveyBatchWritePort survive; executor terminated. |
| Build and regression | Focused 15 named checks; independent strict Make 54 mains, 1,774 named checks (15 new); 48 JUnit cases (46 bridged mains + two native). Both full hosted Maven builds pass; 220 exact production classes and working CLI, byte-identical archives. |

Hosted Java quality run [50160406828](https://github.com/sabareeshrao/ATSJ/actions/runs/50160406828); code commit 282a6498c3dbc68f2a5ba8918596e1663bc174e1. Both Maven builds produced SHA-256 dd57dca4cc3a3ad69cc82848d9f17daa88b94749bcecea0aacf86a11287cffd4. See [actual output](VERIFICATION.md).

M08, M09 and M10 gain deeper evidence; M11 is reinforced. No additional milestone or phase completion claimed. The original single-owner contract was not defective for its stated scope; the reproduced race motivated the new concurrent boundary. Guarantees are limited to one instance within one process. Stress results are not proof of all possible schedules, throughput/latency, database isolation, persisted revisions, production readiness or learner mastery. Caller-side stale read-modify-write is still unaddressed and is Day 62's objective.
