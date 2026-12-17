#!/bin/sh
# From career/project. An intentionally corrupted archive must not be installed.
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
printf 'corrupt fixture\n' > "$work/bad.tar.gz"
if sh tooling/bootstrap-maven.sh "$work/install" "$work/bad.tar.gz"; then
    echo "CHECKSUM_GATE_BYPASS" >&2
    exit 1
else
    status=$?
fi
test ! -e "$work/install"
printf 'Bootstrap rejected corrupt archive (exit %s); no extraction destination created\n' "$status"
