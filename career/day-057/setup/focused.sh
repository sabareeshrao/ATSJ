#!/bin/sh
# Run from career/project after package.sh.
set -eu
java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyBatchIntakeTest
