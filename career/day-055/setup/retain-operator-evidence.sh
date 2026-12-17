#!/bin/sh
# Run from career/project: the gate consumes the verified summary, not just stdout.
set -eu
sh -e ../day-055/setup/reproduce-operator.sh > build/day55-gate/operator-summary.log
cat build/day55-gate/operator-summary.log
