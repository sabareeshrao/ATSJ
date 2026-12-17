#!/bin/sh
# APP toolchain is full JDK 21; Maven's distribution is pinned to 3.9.9.
set -eu
maven=${1:?Pass path to pinned mvn}
java_version=$(java -version 2>&1)
compiler_version=$(javac --version 2>&1)
maven_version=$("$maven" --version)
printf '%s\n%s\n%s\n' "$java_version" "$compiler_version" "$maven_version"
printf '%s\n' "$java_version" | grep -Eq 'version "21([."-])'
printf '%s\n' "$compiler_version" | grep -Eq '^javac 21([.]|$)'
printf '%s\n' "$maven_version" | grep -Eq 'Apache Maven 3\.9\.9([[:space:]]|$)'
printf '%s\n' "$maven_version" | grep -Eq 'Java version: 21([.,[:space:]]|$)'
echo "Toolchain accepted: full JDK 21 and Maven 3.9.9"
