# Sorted, type-safe review views
- Preserve registry insertion order and previously verified Page<T> contracts.
- Support natural ordering for comparable values with a recursive comparison bound, and explicit Comparator policies for non-comparable survey objects.
- Survey review order: images descending or bytes descending, then exact ID ascending for deterministic ties.
- Never sort the original registry snapshot in place; create an independent immutable shallow sorted list; sort before pagination.
- Reject null source, null comparator and null elements. Preserve duplicate elements if a comparator returns zero.
- Reproduce and correct unsafe narrowing subtraction in the byte comparator; verify long boundary values.
- Local memory-only views, not database or concurrency-safe ordering. No original entry-point changes.
