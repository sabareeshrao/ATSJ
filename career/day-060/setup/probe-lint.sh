#!/bin/sh
# From career/project. Reproduce original warning in an isolated copy on full JDK 21.
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir -p "$work/production" "$work/classes"
cp -R packaged/src/main/java/. "$work/production/"
# Undo only the four newly introduced serialization declarations in the copy.
python3 - "$work/production" <<'PY'
from pathlib import Path
import sys,re
root=Path(sys.argv[1])
paths=[root/'com/atsj/survey'/p for p in ['error/SurveyInputException.java','service/RemediationLineage.java','service/RemediationSnapshotCodec.java','service/SurveyBatchWritePort.java']]
for path in paths:
    text=path.read_text()
    text,n=re.subn(r'^[ \t]*@java\.io\.Serial\n[ \t]*private static final long serialVersionUID = 1L;\n','',text,flags=re.M)
    assert n==1,path
    path.write_text(text)
PY
# The original local reference used -source/-target on its trimmed JDK compiler.
# On a full JDK use --release 21.
find "$work/production" -name '*.java' | sort > "$work/sources"
javac --release 21 -encoding UTF-8 -Xlint:all -Werror -d "$work/classes" @"$work/sources"
