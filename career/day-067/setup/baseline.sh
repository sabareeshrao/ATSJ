#!/bin/sh
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
jar=build/dist/atsj-manifest.jar
if command -v javac >/dev/null 2>&1; then
    javac --release 21 -encoding UTF-8 -Xlint:all -Werror -cp "$jar" -d "$work" ../day-067/fixture/BlankRequestProbe.java
else
    java -m jdk.compiler/com.sun.tools.javac.Main -source 21 -target 21 -encoding UTF-8 -Xlint:all -Werror -cp "$jar" -d "$work" ../day-067/fixture/BlankRequestProbe.java
fi
echo 'Baseline probe compilation: exit 0'
java -cp "$jar:$work" BlankRequestProbe
