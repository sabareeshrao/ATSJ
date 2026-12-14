# Day 004 reference verification

OpenJDK 21.0.12.1, Linux. SurveyBatch, SurveyBatchTest, LoopChecks and a copy of the Day 003 validator's validate method compiled together in an isolated directory. The batch uses only validate, not the average helper.

## Batch
```text
Accepted: 3, rejected: 2
First invalid index: 1
```

## Regression
```text
PASS mixed accepted
PASS mixed rejected
PASS empty accepted
PASS empty rejected
PASS all invalid accepted
PASS all invalid rejected
PASS first invalid
PASS all valid
PASS empty search
9 checks passed
```

## Loop experiments
```text
While count: 3
Do-while attempts: 1
Postfix: 2, now: 3
Prefix: 4, now: 4
Post-decrement: 4, now: 3
Pre-decrement: 2, now: 2
Visited before break: 1
```

Windows and IntelliJ actions are replay. Learner execution is not assessed.
