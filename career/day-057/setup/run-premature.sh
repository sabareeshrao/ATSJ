#!/bin/sh
# Run from career/project after compiling the application port.
set -eu
java --class-path build/packaged/main ../day-057/setup/PrematureWriteProbe.java
