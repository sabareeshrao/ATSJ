#!/bin/sh
# Run from career/project; evidence artifacts live under the ignored build directory.
set -eu
log=$(mktemp)
trap 'rm -f "$log"' EXIT
sh -e ../day-054/setup/01-clean-package.sh > "$log" 2>&1
mkdir -p build/day55-gate
cp "$log" build/day55-gate/build.log
sh -e ../day-054/setup/02-archive-visibility.sh > build/day55-gate/archive.log 2>&1
sh -e ../day-054/setup/03-milestone-audit.sh > build/day55-gate/milestones.log
cat build/day55-gate/milestones.log
grep 'Exact production class set:' build/day55-gate/archive.log
