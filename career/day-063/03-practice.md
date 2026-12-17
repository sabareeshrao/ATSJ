# Independent practice

1. In a disposable checkout of Day 62 production source, run the baseline probe with the Day 63 fixture. Explain why the result was legal for the old unconditional API, but incompatible with a version-aware caller decision.
2. Run the corrected focused regression and trace the latch sequence: observation at version 0, competing write at version 1, stale import and refreshed decision at version 2. Explain why no worker may publish.
3. Design a separate test for a malformed file and stale token. Identify the boundary where input validation wins, versus the store's stale-first business-validation rule.
4. Explain why a conditional header-only request checks the token without changing the version, and why stale or uncertain outcomes must not automatically retry. Independently add a passing exercise that reverses two valid row completion times and checks order.
