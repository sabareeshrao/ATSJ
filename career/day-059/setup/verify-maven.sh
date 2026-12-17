#!/bin/sh
# Run from career/project with Maven 3.9.9/JDK 21 available.
set -eu
mvn -B -ntp -C clean verify
python3 packaged/verify-maven-archive.py
java -jar target/atsj-manifest-0.59.0.jar packaged/fixtures/manifest/mixed.tsv
