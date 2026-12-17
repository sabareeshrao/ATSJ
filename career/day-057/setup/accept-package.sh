#!/bin/sh
# Run from career/project after clean package; capture independent consumer from JAR.
set -eu
sh -e ../day-018/setup/11-verify-archive.sh
java --class-path build/dist/atsj-manifest.jar ../day-057/setup/PortAcceptance.java
