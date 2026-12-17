# Independent practice
- Explain why storing only the final REVIEWED state and revision cannot reconstruct or validate all accepted decisions.
- Inspect an initial and a progressed snapshot; trace item status, comparison flags, actions and resulting state. Decode and encode again and compare exact bytes.
- Corrupt a claimed final state, one revision, one action or comparison flag. Predict the validation category and verify no new output snapshot is created.
- Resume a review in a new process from a saved snapshot and submit the old revision; explain why its command is stale.
- Explain the storage limits, why canonical text is different from native Java object deserialization, and why valid bytes alone do not establish authentication or tamper resistance.
