# M08 collection-based registry acceptance
| Original criterion | Actual scope and evidence |
|---|---|
| Register by stable ID | Original SurveyRegistryTest and BatchSurveyStoreTest confirm insert-only behavior, exact-value ID lookup, independent store instances and mixed insert results. |
| Find by stable ID | Test distinguishes equal String values from object identity and case-sensitive variants. |
| Update by stable ID | SurveyUpdateEqualityTest and mixed replacement tests confirm replace-only behavior, existing references, missing-ID rejection and old snapshot retention. |
| Define duplicate handling | A naive single-call loop publishes a prefix before a late duplicate. The corrected stage/swap adapter returns a typed first rejection and leaves the previous state intact, including repeated IDs across different operation types. |
| Define ordering | Existing insertion-order contract is retained; replacements keep their position and new IDs append in command order. Tests compare exact lists and rendered inventory text. |
| Packaged evidence | Full suite: 51 mains, 1,682 assertions; 36 new focused checks, exact production-only archive of 197 class entries; external packaged consumer confirms apply/reject and exact report totals. |
M08 is accepted for the local single-owner collection adapter. This is not a database transaction or concurrency guarantee; M09 must define port/adapter boundaries and substitutable test doubles. M10 and M11 remain planned.
