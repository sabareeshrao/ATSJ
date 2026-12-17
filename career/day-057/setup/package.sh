#!/bin/sh
# Run from career/project, using compiler and archive modules from OpenJDK 21.
set -eu
log=$(mktemp)
trap 'rm -f "$log"' EXIT
if make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main' > "$log" 2>&1; then
    status=0
else
    status=$?
fi
mkdir -p build/day57
cp "$log" build/day57/regression.log
if [ "$status" -ne 0 ]; then cat "$log"; exit "$status"; fi
grep -E '^Compiling |^All configured test entry points|^Packaged ' "$log"
python3 - "$log" <<'PY'
import re,sys
s=open(sys.argv[1]).read()
sections=re.split(r"^=== (.+?) ===\s*$",s,flags=re.M)
assert len(sections[1::2]) == len(set(sections[1::2]))
counts=[int(x) for x in re.findall(r"^(\d+) checks passed$",s,re.M)]
assert len(counts)==len(sections[1::2])-1
print(f"Executed mains={len(sections[1::2])}; assertion-reporting mains={len(counts)}; checks={sum(counts)}")
PY
