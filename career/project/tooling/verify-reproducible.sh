#!/bin/sh
# From career/project after the first successful clean verify.
set -eu
maven=${1:?Pass path to pinned mvn}
archive=target/atsj-manifest-0.59.0.jar
test -s "$archive"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp "$archive" "$work/first.jar"
"$maven" -B -ntp -C -o clean verify
test -s "$archive"
first=$(sha256sum "$work/first.jar" | cut -d ' ' -f 1)
second=$(sha256sum "$archive" | cut -d ' ' -f 1)
printf 'First build SHA-256:  %s\nSecond build SHA-256: %s\n' "$first" "$second"
if ! cmp -s "$work/first.jar" "$archive"; then
    echo "REPRODUCIBILITY_FAILURE: archive bytes differ" >&2
    exit 1
fi
echo "Byte-identical archives from two clean builds (same toolchain)"
