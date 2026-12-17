# Independent practice
1. Compare two sibling files with equal revisions but different reasons. Predict why revision matching alone cannot identify the intended parent.
2. Compute their envelope digests independently. Advance from the intended parent using its retained digest; substitute the sibling and verify the exact mismatch and absent successor.
3. Alter a child decision in an already accepted prefix while leaving the transition legal. Local inspection can still pass; independent edge verification must reject it.
4. Trace empty command, stale revision and existing target cases; verify no output file is created or replaced. Explain why sibling publication remains allowed and why a trusted latest-head store would be a separate responsibility.
