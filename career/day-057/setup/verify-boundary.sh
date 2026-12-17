#!/bin/sh
# Run from career/project after a compile; compile port and use case with domain only.
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir -p "$work/domain/com/atsj/survey" "$work/app"
cp -R build/packaged/main/com/atsj/survey/domain "$work/domain/com/atsj/survey/"
java -m jdk.compiler/com.sun.tools.javac.Main -source 21 -target 21 -encoding UTF-8 \
    -classpath "$work/domain" -d "$work/app" \
    packaged/src/main/java/com/atsj/survey/service/SurveyBatchWritePort.java \
    packaged/src/main/java/com/atsj/survey/service/SurveyBatchIntake.java
test -f "$work/app/com/atsj/survey/service/SurveyBatchIntake.class"
test -f "$work/app/com/atsj/survey/service/SurveyBatchWritePort.class"
test ! -e "$work/domain/com/atsj/survey/service"
test ! -e "$work/app/com/atsj/survey/service/LocalSurveyBatchAdapter.class"
test ! -e "$work/app/com/atsj/survey/service/BatchSurveyStore.class"
echo 'PASS: port and intake compiled with only domain classes; no concrete storage adapter on classpath'
printf 'Compiled application class entries: '
find "$work/app" -type f -name '*.class' | wc -l
