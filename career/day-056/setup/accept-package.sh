#!/bin/sh
# Run from career/project, prove production-only JAR and external consumer use.
set -eu
sh -e ../day-018/setup/11-verify-archive.sh
java --class-path build/dist/atsj-manifest.jar ../day-056/setup/BatchRegistryAcceptance.java
