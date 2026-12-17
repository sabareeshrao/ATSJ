# Day 064 acceptance

| Gate | Result | Evidence |
|---|---|---|
| Unsafe consumer baseline | Actual commit occurs before lost acknowledgement; unsafe reported 0 versus actual registry size 1, exits 1 | [Baseline](evidence/baseline.log) |
| Applied / empty / rejected / stale | Real store counts and observed versions, old header-only no store data, matched empty checked no-op, physical line = index + 2, no rejected prefix | [52 focused checks](evidence/fixed.log) |
| Known pre-publication failures | File header and UTF-8, size cap, missing path and worker cause classified with zero committed inserts, no invented total | [Focused checks](evidence/fixed.log) |
| Uncertain publication | Before- and after-commit exceptions both UNKNOWN to caller; exact checked cause retained and no automatic retry | [Focused checks](evidence/fixed.log) |
| Diagnostic formatting | Exact single-line output, quoted text and escaped controls, deterministic locales, no exception messages or internal paths; impossible receipt shapes rejected | [Focused checks](evidence/fixed.log) |
| Compatibility / verification | Original parser, intake, port and CLI retained; 57 Make mains, 1,900 named checks, 51 JUnit cases, exact 247 production classes | [Hosted build](evidence/ci-build.log) |
| Reproducibility | Two clean archives byte-identical | [Hosted repeat](evidence/ci-repeat.log) |

M08–M11 reinforced. No new milestone; one distinct competency added for unknown-effect receipt classification. Known counts rely on the established writer result contract. Receipt is an application projection, not durable audit evidence; actual reconciliation after unknown writes is outside this scope. No global or cross-process guarantee, no learner mastery claim.
