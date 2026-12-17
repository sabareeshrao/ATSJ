#!/bin/sh
# Run from repository root, after the current build and corrected operator runs.
set -eu
cat career/project/build/day55-gate/milestones.log career/project/build/day55-gate/operator-summary.log > career/project/build/day55-gate/phase-evidence.log
python3 career/day-055/setup/phase-gate.py . roadmap/plan.json career/project/build/day55-gate/phase-evidence.log career/day-055/BASELINE.json verify
