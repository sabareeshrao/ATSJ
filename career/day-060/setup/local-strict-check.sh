#!/bin/sh
# Local reference JDK has compiler modules but no javac launcher or --release metadata.
# This is not the full-JDK acceptance lane. Run from career/project.
set -eu
console=${1:?Verified JUnit console jar required}
log=$(mktemp)
trap 'rm -f "$log"' EXIT
if make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' \
    JAR='java -m jdk.jartool/sun.tools.jar.Main' \
    JAVAC_FLAGS='-source 21 -target 21 -encoding UTF-8 -Xlint:all -Werror' >"$log" 2>&1; then
    status=0
else
    status=$?
fi
mkdir -p build/day60
cp "$log" build/day60/regression.log
if [ "$status" -ne 0 ]; then cat "$log"; exit "$status"; fi
grep -E '^Compiling |^All configured test entry points|^Packaged ' "$log"
python3 - "$log" <<'PY'
import re,sys
s=open(sys.argv[1]).read()
mains=re.findall(r'^=== (.+?) ===\s*$',s,re.M)
counts=[int(n) for n in re.findall(r'^(\d+) checks passed$',s,re.M)]
assert len(mains)==len(set(mains)) and len(counts)==len(mains)-1
print(f"Executed mains={len(mains)}; assertion-reporting mains={len(counts)}; checks={sum(counts)}")
PY
# Native and bridged JUnit tests also compile with warnings treated as errors.
mkdir -p build/day60/junit
java -m jdk.compiler/com.sun.tools.javac.Main -source 21 -target 21 -encoding UTF-8 -Xlint:all -Werror \
    -cp "build/packaged/main:build/packaged/test:$console" -d build/day60/junit \
    packaged/src/test/java/com/atsj/survey/build/*.java
echo 'Strict JUnit test compilation: exit 0 (no warnings)'
java -jar "$console" execute --class-path "build/packaged/main:build/packaged/test:build/day60/junit" \
    --select-class com.atsj.survey.build.AcceptedSurveyJUnitTest \
    --select-class com.atsj.survey.build.PackagedRegressionTest \
    --disable-banner --disable-ansi-colors --details=summary --fail-if-no-tests
