# Independent practice — interface substitution
Declare a SurveyStore reference assigned to a SurveyRegistry; create a SurveySnapshotSource reference to the same object.
Use the store to register two nonalphabetical IDs and correct one accepted survey. Verify report total, size, exact lookup and old snapshot.
Try calling update through the read-only reference in a separate scratch file; inspect the compiler error, then use the full store reference.
Implement your own test-only snapshot source using a fixed unmodifiable list; supply it to the same report constructor and predict the result.
Test an empty source, a null source and two Integer.MAX_VALUE counts. Compare the command responses with your predictions before assessment.
