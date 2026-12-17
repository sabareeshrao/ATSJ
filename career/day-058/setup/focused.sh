#!/bin/sh
set -eu
java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.ParallelManifestIntakeTest
