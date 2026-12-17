#!/bin/sh
# Run from career/project with the packaged JAR. Baseline uses the Day 65 JAR.
set -eu
jar="$(pwd)/build/dist/atsj-manifest.jar"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"
printf 'id\tcount\tbytes\tlatitude\tlongitude\nSUR-A\t2\t100\t30\t-97\n' > seed.tsv
printf 'id\tcount\tbytes\tlatitude\tlongitude\nSUR-B\t3\t100\t30\t-97\nSUR-C\t4\t100\t30\t-97\n' > intake.tsv
run() {
    expected=$1; env_value=$2; property=$3
    printf '\n$ '
    if [ "$env_value" = UNSET ]; then
        printf 'env -u ATSJ_INTAKE_WORKERS '
    else
        printf 'env ATSJ_INTAKE_WORKERS=%s ' "$env_value"
    fi
    # Reconstruct command explicitly to avoid shell evaluation.
    code=0
    if [ "$env_value" = UNSET ]; then
        if [ "$property" = UNSET ]; then
            printf 'java -cp %s com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv\n' "$jar"
            env -u ATSJ_INTAKE_WORKERS java -cp "$jar" com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv > out.log 2> err.log || code=$?
        else
            printf 'java -Datsj.intake.workers=%s -cp %s com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv\n' "$property" "$jar"
            env -u ATSJ_INTAKE_WORKERS java "-Datsj.intake.workers=$property" -cp "$jar" com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv > out.log 2> err.log || code=$?
        fi
    else
        if [ "$property" = UNSET ]; then
            printf 'java -cp %s com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv\n' "$jar"
            env "ATSJ_INTAKE_WORKERS=$env_value" java -cp "$jar" com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv > out.log 2> err.log || code=$?
        else
            printf 'java -Datsj.intake.workers=%s -cp %s com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv\n' "$property" "$jar"
            env "ATSJ_INTAKE_WORKERS=$env_value" java "-Datsj.intake.workers=$property" -cp "$jar" com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv > out.log 2> err.log || code=$?
        fi
    fi
    if [ -s out.log ]; then cat out.log; else echo '[stdout empty]'; fi
    if [ -s err.log ]; then echo '[stderr]'; cat err.log; else echo '[stderr empty]'; fi
    printf 'Exit code: %s\n' "$code"
    test "$code" -eq "$expected" || { echo "ASSERTION FAILED: expected exit $expected"; return 1; }
    if [ "$expected" -eq 2 ]; then
        test ! -s out.log
        grep -Fx 'status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS' err.log
    else
        test ! -s err.log
        grep -Fx 'session=LOCAL phase=INTAKE version=2 total=3' out.log
    fi
}
if [ "${1:-fixed}" = baseline ]; then
    run 2 UNSET 0
    exit
fi
run 0 UNSET UNSET
cp out.log default.log
run 0 1 UNSET
cmp default.log out.log; echo 'Environment worker=1 output identical to default (cmp exit 0)'
run 0 UNSET 4
cmp default.log out.log; echo 'Property worker=4 output identical to default (cmp exit 0)'
run 0 invalid 3
cmp default.log out.log; echo 'Explicit property overrides invalid lower-priority environment (cmp exit 0)'
run 2 UNSET 0
run 2 2 0
run 2 invalid UNSET
run 2 4 ''
run 2 '' UNSET
run 2 UNSET 5
echo 'All ten startup configuration process cases passed.'
