# Diagnostic assertions for the produced archive; run from career/project.
set -eu
artifact=build/dist/atsj-manifest.jar
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' 0
test -s "$artifact"; echo 'Artifact exists and is nonempty'
java -m jdk.jartool/sun.tools.jar.Main --list --file "$artifact" > "$tmp/entries"
grep -Fx 'com/atsj/survey/cli/ManifestImportDemo.class' "$tmp/entries"
unzip -p "$artifact" META-INF/MANIFEST.MF > "$tmp/manifest"
tr -d '\r' < "$tmp/manifest" > "$tmp/manifest.txt"
grep -Fx 'Main-Class: com.atsj.survey.cli.ManifestImportDemo' "$tmp/manifest.txt"
find build/packaged/main -type f -name '*.class' | sed 's#^build/packaged/main/##' | LC_ALL=C sort > "$tmp/expected-classes"
grep '\.class$' "$tmp/entries" | LC_ALL=C sort > "$tmp/actual-classes"
cmp "$tmp/expected-classes" "$tmp/actual-classes"; printf 'Exact production class set: '; wc -l < "$tmp/actual-classes"
# Only package/class entries, META-INF/ and its manifest are permitted.
awk '$0 !~ /\/$/ && $0 != "META-INF/MANIFEST.MF" && $0 !~ /\.class$/ {print; bad=1} END {exit bad}' "$tmp/entries"
echo 'No extra non-class payload (no Java source or TSV fixture)'
