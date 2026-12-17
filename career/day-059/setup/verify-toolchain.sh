#!/bin/sh
# From career/project; pass directory containing Maven distribution and JUnit console artifact.
set -eu
base=${1:?Verified download directory required}
(
  cd "$base"
  printf '%s  %s\n' "$(cat apache-maven-3.9.9-bin.tar.gz.sha512)" apache-maven-3.9.9-bin.tar.gz | sha512sum -c -
  cd junit
  printf '%s  %s\n' "$(cat junit-platform-console-standalone-1.11.4.jar.sha1)" junit-platform-console-standalone-1.11.4.jar | sha1sum -c -
)
"$base/apache-maven-3.9.9/bin/mvn" --version
