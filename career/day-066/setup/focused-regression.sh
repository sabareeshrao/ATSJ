#!/bin/sh
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
find packaged/src/main/java -name '*.java' | sort > "$work/sources"
printf '%s\n' packaged/src/test/java/com/atsj/survey/cli/ManifestIntakeConfigurationTest.java packaged/src/test/java/com/atsj/survey/cli/VersionedManifestOperatorTest.java >> "$work/sources"
if command -v javac >/dev/null 2>&1; then
    javac --release 21 -encoding UTF-8 -Xlint:all -Werror -d "$work" @"$work/sources"
else
    java -m jdk.compiler/com.sun.tools.javac.Main -source 21 -target 21 -encoding UTF-8 -Xlint:all -Werror -d "$work" @"$work/sources"
fi
echo 'Focused strict compilation: exit 0'
java -cp "$work" com.atsj.survey.cli.ManifestIntakeConfigurationTest
java -cp "$work" com.atsj.survey.cli.VersionedManifestOperatorTest
