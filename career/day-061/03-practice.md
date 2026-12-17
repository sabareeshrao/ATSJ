# Independent practice

1. Reproduce the baseline on a disposable Git worktree at commit 87ece20ccc82d32ef6ddbc6d38eecc8e3e1ba1e9. Copy today's ConcurrentBatchSurveyStoreTest.java and focused-regression.sh to the corresponding locations in that worktree, then run the script from career/project. Preserve current main. The failure depends on scheduling: increase bounded rounds if necessary; do not claim it failed without observing it.
2. Repeat against the corrected store. Explain why two successful disjoint batches should report different commit totals even when both started together; identify the valid two suffix orders.
3. Predict the duplicate competitor's typed failure and prove no staged prefix survives. Extend the test in a disposable branch with one batch and one direct same-ID registration.
4. Explain why a volatile reference or only synchronizing the assignment is insufficient. Draw the critical section boundaries and the happens-before relation; explain when snapshots can safely be used outside the lock.
5. Run the independent strict Make/JUnit and hosted Maven quality gates with actual results. Do not mark personal mastery until you independently reproduce and explain the evidence.
