#!/bin/sh
# Independent JUnit engine check. Run after Make package; supply a verified console JAR.
set -eu
console=${1:?Path to junit-platform-console-standalone-1.11.4.jar required}
mkdir -p build/day59/junit
java -m jdk.compiler/com.sun.tools.javac.Main -source 21 -target 21 -encoding UTF-8 \
  -cp "build/packaged/main:build/packaged/test:$console" \
  -d build/day59/junit packaged/src/test/java/com/atsj/survey/build/*.java
java -jar "$console" execute \
  --class-path "build/packaged/main:build/packaged/test:build/day59/junit" \
  --select-class com.atsj.survey.build.AcceptedSurveyJUnitTest \
  --select-class com.atsj.survey.build.PackagedRegressionTest \
  --disable-banner --disable-ansi-colors --details=summary --fail-if-no-tests
