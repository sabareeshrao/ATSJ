# Day 065 acceptance

- CLI composes the existing conditional receipt service and adapter with one process-local store. Strict invocation validates both paths and expected token before publication.
- Explicit exits distinguish applied/empty, usage, rejection, stale, infrastructure, unknown publication, and interruption. Test doubles exercise uncertain acknowledgement after an actual write and worker classification; these are not external infrastructure outages.
- The seed and intake are separate atomic operations. No prefix from a rejected second file; a valid seed remains in the local state. Fresh launches start from zero, not shared storage.
- Focused checks and isolated packaged process commands are linked in [execution evidence](VERIFICATION.md). Build registry and strict compile parity are checked; existing JAR entry point remains unchanged.
- M08–M11 reinforced, no new milestone claimed. No durable recovery or learner mastery claimed.
