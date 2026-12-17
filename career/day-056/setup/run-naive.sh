#!/bin/sh
# Run from career/project after the accepted Day 55 package has been built.
set -eu
java --class-path build/packaged/main ../day-056/setup/NaiveBatchProbe.java
