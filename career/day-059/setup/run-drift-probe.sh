#!/bin/sh
set -eu
fixture=$(mktemp)
trap 'rm -f "$fixture"' EXIT
# Deliberately omit the most recent entry; this must not silently pass.
sed '$d' packaged/regression-mains.txt > "$fixture"
sh packaged/verify-registry.sh "$fixture"
