#!/bin/sh
# From career/project; use the actual trimmed compiler fallback only when javac is absent.
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
find packaged/src/main/java -name '*.java' | sort > "$work/sources"
case "${1:-fixed}" in
  baseline)
    printf '%s\n' ../day-064/fixture/FalseRejectionProbe.java >> "$work/sources"
    main=com.atsj.survey.service.FalseRejectionProbe ;;
  fixed)
    printf '%s\n' packaged/src/test/java/com/atsj/survey/service/ManifestIntakeReceiptTest.java >> "$work/sources"
    main=com.atsj.survey.service.ManifestIntakeReceiptTest ;;
  *) echo "Use baseline or fixed" >&2; exit 2 ;;
esac
if command -v javac >/dev/null 2>&1; then
    javac --release 21 -encoding UTF-8 -Xlint:all -Werror -d "$work" @"$work/sources"
else
    java -m jdk.compiler/com.sun.tools.javac.Main -source 21 -target 21 -encoding UTF-8 \
        -Xlint:all -Werror -d "$work" @"$work/sources"
fi
echo "Focused strict compilation: exit 0"
java -cp "$work" "$main"
