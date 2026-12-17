# Day 055 — Core Java phase acceptance gate and Advanced Java prerequisite handover

16 substantive actions, steps 1037–1052. Brief English mentor notes; detailed upgrade pending. No new production Java classes or assertions. Two handover defects corrected.

| Time | Action | Step |
|---|---|---:|
| 09:00 | [Define the formal Core Java phase gate](01-contract.md) | 1037 |
| 09:20 | [Trace M01–M07 to current executable evidence](02-criteria.md) | 1038 |
| 09:40 | [Reproduce clean Core Java package and current milestone audit](setup/reproduce.sh) | 1039 |
| 10:20 | [Reproduce caller-directory regression in historical handover script](setup/reproduce-old.sh) | 1040 |
| 10:40 | [Isolate operator directory changes with subshells](setup/reproduce-operator.sh) | 1041 |
| 11:10 | [Verify both isolated operator runs and output parity](setup/reproduce-operator.sh) | 1042 |
| 11:40 | [Implement phase membership, prerequisite and evidence checks](setup/phase-gate.py) | 1043 |
| 12:10 | [Record and compare deterministic source baseline](setup/phase-gate.py) | 1044 |
| 13:00 | [Reproduce missing operator summary at phase gate](06-missing-summary.md) | 1045 |
| 13:30 | [Retain corrected operator evidence at the gate boundary](setup/retain-operator-evidence.sh) | 1046 |
| 14:00 | [Execute formal phase acceptance against live evidence](setup/run-gate.sh) | 1047 |
| 14:30 | [Independently re-record and compare accepted source baseline](setup/record-baseline.sh) | 1048 |
| 15:00 | [Prove incomplete milestone and changed baseline are rejected](setup/probe-gate.py) | 1049 |
| 15:30 | [Assign residual risks and Advanced Java prerequisites](03-risk-register.md) | 1050 |
| 16:00 | [Practice an independent acceptance decision](04-practice.md) | 1051 |
| 16:30 | [Accept local Core Java phase and hand off Day 56](05-handover.md) | 1052 |

[Actual execution evidence](VERIFICATION.md) · [Source baseline](BASELINE.json) · [Risk register](03-risk-register.md) · [Independent practice](04-practice.md) · [Communications](../../communications/day-055.md) · [Question revision](../../interview/day-055.json).

## Reproduce from repository root

```sh
cd career/project
sh -e ../day-055/setup/reproduce.sh
sh -e ../day-055/setup/retain-operator-evidence.sh
cd ../..
sh -e career/day-055/setup/run-gate.sh
sh -e career/day-055/setup/record-baseline.sh
python3 career/day-055/setup/probe-gate.py
```

The original Day 54 runner is retained as historical evidence; its commands were originally exercised individually. Use the corrected Day 55 runner in this sequence.
