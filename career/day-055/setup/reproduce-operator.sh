#!/bin/sh
# Run from career/project. Isolate caller directory changes and keep each output.
set -eu
project=$(pwd)
work=$(mktemp -d "${TMPDIR:-/tmp}/atsj-day55.XXXXXX")
mkdir "$work/workspace A" "$work/workspace B"
for name in A B; do
    (cd /tmp && sh "$project/../day-054/setup/run-operator-acceptance.sh" \
        "$project/build/dist/atsj-manifest.jar" "$work/workspace $name") \
        > "build/day55-gate/operator-$name.log" 2>&1
    grep '^HANDOVER_ACCEPTED ' "build/day55-gate/operator-$name.log"
done
diff -r "$work/workspace A/operator/entries" "$work/workspace B/operator/entries"
cmp "$work/workspace A/operator/audit.csv" "$work/workspace B/operator/audit.csv"
echo 'PASS: isolated operator entries and audit CSV identical'
