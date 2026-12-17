# Version policy and conflict handling

One store-wide commit generation is intentionally conservative: even an unrelated accepted write invalidates a previously observed snapshot. This protects decisions based on the complete ordered view. A successful nonempty batch advances once, while a duplicate, absent target, malformed contained command, stale token or empty batch does not. Even equal-value accepted replacement advances because this is a write-event generation, not a hash of content.

Always snapshot data and version together. Checking a version outside the monitor and later calling unconditional apply would reopen a time-of-check/time-of-use gap; compare and publish under the existing monitor instead. Store-level stale checks precede validation of contained commands; the adapter continues to require valid non-null application command objects, and both paths reject malformed outer arguments. A matched outcome can be Applied or Rejected, so "matched" is not synonymous with mutation.

Never wrap a long generation. Calculate the next version with Math.incrementExact before touching published state. The overflow test uses reflection only on an isolated test instance to simulate Long.MAX_VALUE; production clients must not modify store internals.

A caller receiving stale must reread and decide whether to recompute, abandon or request clarification. Do not just retry the old replacement with the current version. This is optimistic conflict detection for one in-process registry, implemented using the existing monitor; it is not a lock-free CAS algorithm, database version column or distributed transaction. Separate store instances may reuse a numeric version. Do not transfer tokens between instances or after restart.
