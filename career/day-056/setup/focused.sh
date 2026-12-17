#!/bin/sh
# Run from career/project, after package.sh has completed.
set -eu
java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.BatchSurveyStoreTest
