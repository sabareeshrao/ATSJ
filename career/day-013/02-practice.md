# Independent practice
1. Register three accepted records in nonalphabetical ID order. Predict and then confirm the snapshot order.
2. Create a new accepted record with the same ID text but a different image count, using new String for the ID. Confirm register returns false, original count and size are unchanged.
3. Retrieve a missing exact ID, then try null and blank lookup inputs separately. Explain the difference.
4. Take a snapshot, register another record and compare both sizes. Attempt snapshot.add and handle the expected UnsupportedOperationException; verify registry state.
5. In an isolated draft replace putIfAbsent with put and reproduce the overwrite; restore the original implementation and rerun the assertions. Explain why this is not an explicit update.
