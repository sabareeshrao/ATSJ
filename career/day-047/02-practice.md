# Independent practice
- Draw the ordered map keyed by review ID and line. Explain why the same physical line in another review cannot identify an item.
- Issue a two-item batch where the second revision is stale. Predict the rejection index and both old states, then compare with actual output.
- Apply a valid batch, inspect the revisions, and retry the old commands against the new snapshot. Explain why the stale revision is rejected.
- Try a duplicate key, an unselected line, an invalid state transition and a backdated decision. Explain why no earlier staged decision escapes.
- Distinguish all-or-nothing local snapshot construction from a database transaction or thread-safe compare-and-set. Verify that reviewed disposition does not repair the source artifact.
