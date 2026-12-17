# Operator contract — version-aware local manifest intake

Use the separate `com.atsj.survey.cli.VersionedManifestOperator` class from the packaged production JAR. Exactly three arguments: seed TSV, explicit expected version, subsequent TSV. The seed runs conditionally against version zero; a successful nonempty seed advances the same store to version one. An empty seed leaves it at zero. A failed seed ends the session without attempting intake. Neither path retries.

One fresh in-memory store per invocation. A printed version is only meaningful for that instance; no durable database, cross-process continuation, or global atomicity across the two files is promised. Each file is independently all-or-nothing. The seed can remain committed in the session even when the second file is rejected.

Validate arity, both path syntaxes and canonical unsigned decimal token (0 or no leading zero, up to Long.MAX_VALUE) before importing. Treat the token as an expected version, not a row count. Reuse bounded parse, validation, parallel work, conditional write, and existing receipt formatting.
