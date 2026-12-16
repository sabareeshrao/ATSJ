# Day 023 — Independent exercises
1. Predict plain IntStream and LongStream sum outputs for MAX_VALUE followed by one. Reproduce the negative probe and explain why casting the already-overflowed int to long cannot repair it.
2. Compute count, sum, min, max and average for 3, 1, 4, 2, 5; then use filter and mapToLong to compute odd, even and odd-square sums. Widen before multiplication.
3. For two surveys (2 images/20 bytes and 8 images/160 bytes), explain the unweighted mean (15) and weighted ratio (18). Check empty and zero-byte cases.
4. Add a test case for overflow beyond Long.MAX_VALUE, then run the focused suite and clean package. Verify existing CLI outputs and confirm the registry remains unchanged.
