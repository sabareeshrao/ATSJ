# Day 062 acceptance

| Gate | Result | Evidence |
|---|---|---|
| Stale intent reproduced | Verified negative baseline, count 2 rather than 3 | [Actual output](evidence/stale-before.log) |
| Version contract | Accepted writes advance once; no-op and rejection unchanged; checked overflow before mutation | [39 focused checks](evidence/fixed.log) |
| Conditional publication | One winner, one stale 1/2 result in 64 competitions; zero stale prefix; explicit reread reaches count 3 | [Focused checks](evidence/fixed.log) |
| Snapshot coherence | 256 paired commits and 512 reader snapshots; retained snapshot immutable | [Focused checks](evidence/fixed.log) |
| Application boundary | Optional app-owned port, old write port unchanged; translated outcomes | [Focused checks](evidence/fixed.log) |
| Builds | 55 Make mains, 1,813 named checks; 49 hosted JUnit cases; exact 229 production classes | [Hosted build](evidence/ci-build.log) |
| Reproducibility | First and second clean builds byte-identical | [Hosted repeat](evidence/ci-repeat.log) |

M08–M11 reinforced; no additional milestone is claimed. One in-process instance and lifetime only, not durable, cross-node or database isolation. Concurrent testing does not prove every possible schedule. Explicitly refresh and recompute stale intentions rather than automatically retry. Learner mastery not measured.
