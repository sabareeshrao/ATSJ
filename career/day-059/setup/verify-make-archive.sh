#!/bin/sh
set -eu
sh -e ../day-018/setup/11-verify-archive.sh
java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv
