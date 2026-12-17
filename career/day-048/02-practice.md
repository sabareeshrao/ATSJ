# Independent practice
- Start with three selected items and one omitted issue. Predict counts after four decisions for one item, two for another and none for the third.
- Reconcile one CSV row per accepted decision, not one per item. Trace every one-based revision back to the actual work-item history.
- Inspect the comma, quote and Telugu characters in the validated reason using a CSV parser. Revisit Q0784: delimiter joining alone is not CSV serialization; Q2101: a Writer writes characters and file encoding belongs at the publishing boundary.
- Explain why a rejected staged batch adds no accepted decision rows, and why priority/item-revision order is not global chronology.
- Compare the original file before and after a second CREATE attempt; explain why this is not a tamper-proof audit ledger or proof of artifact repair.
