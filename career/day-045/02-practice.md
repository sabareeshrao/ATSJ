# Independent practice
1. Compare the first-three issue rows with the priority-ranked top three. Trace each replacement of the worst queue item and explain why its head uses the reversed comparator.
2. Run limits 0, 1, 3 and 256. Compute the full category counts, selected rows and omitted count separately. Verify equal-priority ties preserve physical line order even when the cutoff splits a category.
3. Use the full-sort Python oracle and compare the ordered prefix for every requested limit. Explain why heap iteration is not a sorted traversal.
4. Substitute a header-only manifest and all-valid requests. Confirm all categories are zero. Supply -1, 257 and a nonnumeric value; verify errors are not confused with valid empty reviews.
5. Explain why remediation is a decision-support view only; it does not retry, approve, modify or discard the original validation report.
