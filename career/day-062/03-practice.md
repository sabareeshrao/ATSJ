# Independent practice

1. Run the baseline fixture from career/project with the Day 61 code (or today's unchanged unconditional API): sh ../day-062/setup/focused-regression.sh baseline. Explain why both legal operations return Applied yet a logical increment is missing.
2. Run the fixed focused test. Predict the exact matched and stale outcomes of two callers observing version 1; verify the losing prefix is absent. Reread and recompute, rather than resubmitting the old command with a new token.
3. Extend the fixture in a disposable branch: a user reads version 4, an unrelated accepted update advances to 5, then the original caller tries to submit. Explain why the global token intentionally rejects the intention.
4. Explain why generation and values must be captured under one monitor, why a rejected/empty batch cannot advance the token, and why overflow is checked before mutation.
5. Exercise the optional application-owned versioned port without accessing concrete store types. Run the independent build gates and record actual responses before self-assessing mastery.
