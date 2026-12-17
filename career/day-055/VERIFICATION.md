# Day 055 — Actual reference execution

Linux, OpenJDK 21, GNU Make, Python 3 and POSIX shell. Commands A03/A04/A06/A10 run from career/project; the remainder from repository root. Raw build, old runner, corrected independent operator and evidence logs are retained in [evidence](evidence/). No new assertions or production classes.

## D055-A03

```text
$ sh -e ../day-055/setup/reproduce.sh
M01 ACCEPTED | count/bytes/coordinate boundaries, NaN and infinity
M02 ACCEPTED | mixed counts, first-invalid index, null and empty handling
M03 ACCEPTED | controlled construction, immutable fields, accessors and rejected raw records
M04 ACCEPTED | defaults, varargs and typed categories with unknown source rejection
M05 ACCEPTED | all routing categories, corrected statement parity and inclusive threshold
M06 ACCEPTED | source/test build, public facade, internal visibility and production-only JAR
M07 ACCEPTED | collections, interfaces, equality, exceptions/file input, boundaries and integrated operator
Executed test mains=50; assertion-reporting mains=49; Java assertions=1646
Core acceptance evidence: 7/7; no line or branch coverage percentage measured
Exact production class set: 190
Exit code: 0
```

## D055-A04

```text
$ sh ../day-055/setup/reproduce-old.sh
HANDOVER_ACCEPTED root=dc9fa60b86f24adec164005aec0a8f755eae86b187cc2e1ec1b3b504769bbeb7 tip=b1a5447ba499d36a83d111c8b8d6afc9bc1b96c4f8f4336c8b44180b25c61f97 entries=3 auditRows=4
cat: build/day54-audit/workspace-root.txt: No such file or directory
Exit code: 1
```

## D055-A06

```text
$ sh -e ../day-055/setup/reproduce-operator.sh
HANDOVER_ACCEPTED root=dc9fa60b86f24adec164005aec0a8f755eae86b187cc2e1ec1b3b504769bbeb7 tip=b1a5447ba499d36a83d111c8b8d6afc9bc1b96c4f8f4336c8b44180b25c61f97 entries=3 auditRows=4
HANDOVER_ACCEPTED root=dc9fa60b86f24adec164005aec0a8f755eae86b187cc2e1ec1b3b504769bbeb7 tip=b1a5447ba499d36a83d111c8b8d6afc9bc1b96c4f8f4336c8b44180b25c61f97 entries=3 auditRows=4
PASS: isolated operator entries and audit CSV identical
Exit code: 0
```

## D055-A09

```text
$ sh -e career/day-055/setup/run-gate.sh
cat: career/project/build/day55-gate/operator-summary.log: No such file or directory
Exit code: 1
```

## D055-A10

```text
$ sh -e ../day-055/setup/retain-operator-evidence.sh
HANDOVER_ACCEPTED root=dc9fa60b86f24adec164005aec0a8f755eae86b187cc2e1ec1b3b504769bbeb7 tip=b1a5447ba499d36a83d111c8b8d6afc9bc1b96c4f8f4336c8b44180b25c61f97 entries=3 auditRows=4
HANDOVER_ACCEPTED root=dc9fa60b86f24adec164005aec0a8f755eae86b187cc2e1ec1b3b504769bbeb7 tip=b1a5447ba499d36a83d111c8b8d6afc9bc1b96c4f8f4336c8b44180b25c61f97 entries=3 auditRows=4
PASS: isolated operator entries and audit CSV identical
Exit code: 0
```

## D055-A11

```text
$ sh -e career/day-055/setup/run-gate.sh
P01 ACCEPTED: M01-M07; historical and current evidence paths present
P02 READY TO START: M08-M11 remain planned; no acceptance claimed
BASELINE VERIFY: 286 project files, SHA-256 content identity
PHASE GATE ACCEPTED: local reference only; learner assessment pending
Exit code: 0
```

## D055-A12

```text
$ sh -e career/day-055/setup/record-baseline.sh
P01 ACCEPTED: M01-M07; historical and current evidence paths present
P02 READY TO START: M08-M11 remain planned; no acceptance claimed
BASELINE RECORD: 286 project files, SHA-256 content identity
PHASE GATE ACCEPTED: local reference only; learner assessment pending
PASS: independently recorded baseline matches committed source identity
Exit code: 0
```

## D055-A13

```text
$ python3 career/day-055/setup/probe-gate.py
PHASE GATE BLOCKED: M07 not verified
gate exit=1; baseline created=False
PHASE GATE BLOCKED: baseline mismatch: Makefile
gate exit=1
PASS: both negative fixtures rejected; original plan and baseline unchanged
Exit code: 0
```

P01 accepted for the local tested reference: all seven original criteria, 1,646 existing Java assertions, 50 configured mains including parser probe, exact 190 production classes, two isolated operator acceptances and a 286-file content identity baseline. No claims of code coverage, native Windows/IDE, browser, production or learner assessment.
