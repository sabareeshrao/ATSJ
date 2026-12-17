# Day 063 acceptance

| Gate | Result | Evidence |
|---|---|---|
| Original unconditional gap | Observed 0, competing commit 1, stale decision accepted and final 2; negative probe exits 1 | [Actual baseline](evidence/baseline.log) |
| Shared preparation | Bounded reader and ordered immutable commands, reversed worker completion, caller-only publication, worker termination | [35 focused checks](evidence/fixed.log) |
| Conditional correctness | Stale 0/1, competing commit retained, zero stale prefix, explicit refreshed submission at version 2 | [Focused checks](evidence/fixed.log) |
| Precedence and compatibility | Invalid input before storage token check, stale before business check, matched duplicate retains index/version, legacy header-only no-write, conditional header-only checked no-op | [Focused checks](evidence/fixed.log) |
| Failures | No publication on input, worker or interruption failures; uncertain checked write failure propagated once | [Focused checks](evidence/fixed.log) |
| Build verification | 56 Make mains / 1,848 named checks; 50 JUnit cases; exact 233 production classes; real CLI unchanged | [Hosted build](evidence/ci-build.log) |
| Reproducibility | Two clean builds byte-identical | [Hosted repeat](evidence/ci-repeat.log) |

M08–M11 reinforced, no additional milestone. Reuse existing competency IDs because this integrates skills already introduced. Version tokens are scoped to one in-process store lifetime. Worker and row caps apply per invocation, not global concurrent demand; no throughput or distributed isolation claim. Learner mastery not measured.
