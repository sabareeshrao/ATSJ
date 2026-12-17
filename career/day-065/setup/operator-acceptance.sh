#!/bin/sh
# Run from career/project after make package. Every JVM gets a fresh local store.
set -eu
jar="$(pwd)/build/dist/atsj-manifest.jar"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"
header='id\tcount\tbytes\tlatitude\tlongitude'
printf '%b\nSUR-A\t2\t100\t30\t-97\n' "$header" > seed.tsv
printf '%b\nSUR-B\t3\t100\t30\t-97\nSUR-C\t4\t100\t30\t-97\n' "$header" > intake.tsv
printf '%b\n' "$header" > empty.tsv
printf '%b\nSUR-B\t1\t100\t30\t-97\nSUR-A\t1\t100\t30\t-97\n' "$header" > duplicate.tsv
printf '%b\nSUR-B\t1\t100\t30\t-97\nSUR-BAD\t0\t100\t30\t-97\n' "$header" > invalid.tsv
printf 'wrong header\n' > bad.tsv
run() {
    expected=$1; shift
    printf '\n$ java -cp %s com.atsj.survey.cli.VersionedManifestOperator' "$jar"
    printf ' %s' "$@"; printf '\n'
    code=0
    java -cp "$jar" com.atsj.survey.cli.VersionedManifestOperator "$@" > out.log 2> err.log || code=$?
    cat out.log
    if [ -s err.log ]; then echo '[stderr]'; cat err.log; fi
    printf 'Exit code: %s\n' "$code"
    test "$code" -eq "$expected"
}
run 0 seed.tsv 1 intake.tsv
grep -Fx 'session=LOCAL phase=INTAKE version=2 total=3' out.log
run 4 seed.tsv 0 intake.tsv
grep -Fx 'session=LOCAL phase=INTAKE version=1 total=1' out.log
run 0 seed.tsv 1 empty.tsv
grep -Fx 'session=LOCAL phase=INTAKE version=1 total=1' out.log
run 4 seed.tsv 0 empty.tsv
run 3 seed.tsv 1 duplicate.tsv
grep -Fx 'session=LOCAL phase=INTAKE version=1 total=1' out.log
run 3 seed.tsv 0 invalid.tsv
grep -F 'line=3 code="INVALID_COUNT"' out.log
run 3 seed.tsv 1 bad.tsv
run 5 seed.tsv 1 absent.tsv
run 3 bad.tsv 1 intake.tsv
! grep -q 'phase=INTAKE' out.log
run 2 seed.tsv 9223372036854775808 intake.tsv
test ! -s out.log
run 0 empty.tsv 0 intake.tsv
grep -Fx 'session=LOCAL phase=INTAKE version=1 total=2' out.log
run 0 seed.tsv 1 intake.tsv
grep -Fx 'session=LOCAL phase=INTAKE version=2 total=3' out.log
echo 'All 12 isolated JVM invocations passed exit-code and state checks.'
