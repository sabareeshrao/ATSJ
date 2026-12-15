# The archive path is absolute; the data path is intentionally relative to a new empty cwd.
set -eu
artifact="$(pwd)/build/dist/atsj-manifest.jar"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' 0
cd "$tmp"
java -jar "$artifact" packaged/fixtures/manifest/mixed.tsv
