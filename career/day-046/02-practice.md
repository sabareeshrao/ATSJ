# Independent practice
1. Draw the four allowed state/action edges. Enumerate all 16 state/action combinations, classify four allowed and twelve rejected, and compare against the regression output.
2. Trace open, begin, defer, resume, complete snapshots. Explain why all prior snapshots keep their own history and why completing a review does not change the original validation status.
3. Try a direct completion, action after REVIEWED, and a backdated decision. Distinguish illegal transition from invalid metadata or time order.
4. Verify explicit actor and reason constraints, Unicode code-point count and equal timestamps. Explain why supplied metadata is not authentication.
5. Explain why a caller-managed review identifier plus line is scoped identity rather than a persistent globally unique work-item identity.
