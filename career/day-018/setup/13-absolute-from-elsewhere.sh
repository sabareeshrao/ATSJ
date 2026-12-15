# Both external paths are captured before changing to a new empty cwd.
set -eu
artifact="$(pwd)/build/dist/atsj-manifest.jar"
fixture="$(pwd)/packaged/fixtures/manifest/mixed.tsv"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' 0
cd "$tmp"
java -jar "$artifact" "$fixture"
