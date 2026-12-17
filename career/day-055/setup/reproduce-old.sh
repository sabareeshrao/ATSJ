#!/bin/sh
# Run from career/project; show the historical script's actual failure without overwriting files.
set -u
sh -e ../day-054/setup/05-external-workspaces.sh > build/day55-gate/old-run.log 2>&1
status=$?
tail -n 2 build/day55-gate/old-run.log
exit "$status"
