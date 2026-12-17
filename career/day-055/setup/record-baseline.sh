#!/bin/sh
# Run from repository root. Record a fresh baseline without replacing the committed one.
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
python3 career/day-055/setup/phase-gate.py . roadmap/plan.json career/project/build/day55-gate/phase-evidence.log "$work/baseline.json" record
cmp "$work/baseline.json" career/day-055/BASELINE.json
echo 'PASS: independently recorded baseline matches committed source identity'
