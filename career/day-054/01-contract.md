# ATSJ-054 — Core Java acceptance and reproducible handover
Re-audit M01–M07 against the current clean JDK 21 package rather than infer coverage from past day totals. Use the current test output, independently inspected archive and visibility evidence, and a traceable milestone matrix. Do not manufacture new Java features or assertions merely to fill the day.
- A handover runner accepts the existing JAR and a fresh empty workspace, operates independently of the caller's directory, and retains root/tip and audit evidence for review.
- Repeat the operator sequence in independent workspaces with spaces in their names; compare stored entry and audit bytes, not time-varying receipt timestamps or JAR timestamps.
- Fail closed when evidence is missing, or a handover target is nonempty. Label expected gates as validation, not production bugs.
- M01–M07 are current reference acceptance, not learner mastery. Day 55 remains the phase gate and must record limitations and next prerequisites.
