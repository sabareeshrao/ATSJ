#!/bin/sh
set -eu
sh -e ../day-018/setup/11-verify-archive.sh
java --class-path build/dist/atsj-manifest.jar ../day-058/setup/FileAcceptance.java
