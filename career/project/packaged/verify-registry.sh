#!/bin/sh
# From career/project; optional registry path allows a deliberate negative fixture.
set -eu
registry=${1:-packaged/regression-mains.txt}
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
make -s list-packaged-tests > "$tmp"
if ! diff -u "$tmp" "$registry"; then
    echo "REGRESSION_REGISTRY_DRIFT: Maven bridge does not match Make" >&2
    exit 1
fi
printf 'Packaged regression registry parity: %s entry points\n' "$(wc -l < "$tmp" | tr -d ' ')"
printf 'Historical Make entry points: %s\n' "$(make -s list-historical-tests | wc -l | tr -d ' ')"
