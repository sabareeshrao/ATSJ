#!/bin/sh
# Local reproducible acceptance for the packaged operator. Never delete or overwrite a caller workspace.
set -eu
if [ "$#" -ne 2 ]; then
    echo 'usage: sh run-operator-acceptance.sh <jar> <existing-empty-workspace>' >&2
    exit 2
fi
jar_dir=$(CDPATH= cd "$(dirname "$1")" && pwd)
jar="$jar_dir/$(basename "$1")"
script_dir=$(CDPATH= cd "$(dirname "$0")" && pwd)
if [ ! -f "$jar" ] || [ ! -s "$jar" ]; then
    echo 'HANDOVER_JAR_REQUIRED' >&2
    exit 2
fi
if [ ! -d "$2" ] || [ -n "$(find "$2" -mindepth 1 -print -quit)" ]; then
    echo 'HANDOVER_EMPTY_WORKSPACE_REQUIRED' >&2
    exit 2
fi
work=$(CDPATH= cd "$2" && pwd)
cd "$work"
mkdir -p operator/artifacts/changed operator/entries
printf abc > operator/artifacts/inventory.zip
printf abd > operator/artifacts/changed/inventory.zip
java -cp "$jar" com.atsj.survey.cli.ArtifactReceiptFileDemo observe operator/artifacts/inventory.zip operator/artifacts/good.receipt CREATE
printf 'artifact\treceipt\n../outside.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > operator/mixed.tsv
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-53\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect path\nREVIEW-53\t3\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect, "source"\n' > operator/begin.tsv
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-53\t2\t1\tCOMPLETE_REVIEW\tqa\t2026-12-17T10:00:00Z\tRecord disposition\nREVIEW-53\t3\t1\tDEFER\tqa\t2026-12-17T10:01:00Z\tAwait context\n' > operator/finish.tsv
sha256sum operator/artifacts/inventory.zip operator/artifacts/changed/inventory.zip operator/artifacts/good.receipt operator/mixed.tsv operator/begin.tsv operator/finish.tsv > operator/source-hashes.txt
operator_cli() { java -cp "$jar" com.atsj.survey.cli.RemediationOperatorDemo "$@"; }
operator_cli start operator/artifacts operator/mixed.tsv REVIEW-53 2 operator/entries > operator/start.txt
cat operator/start.txt
root=$(sed -n 's/^root=//p' operator/start.txt)
tip=$(sed -n 's/^tip=//p' operator/start.txt)
operator_cli advance operator/entries "$tip" "$root" 2 operator/begin.tsv > operator/active.txt
cat operator/active.txt
tip=$(sed -n 's/^tip=//p' operator/active.txt)
operator_cli advance operator/entries "$tip" "$root" 2 operator/finish.tsv > operator/finished.txt
cat operator/finished.txt
tip=$(sed -n 's/^tip=//p' operator/finished.txt)
operator_cli inspect operator/entries "$tip" "$root" 2
operator_cli audit operator/entries "$tip" "$root" 2 operator/audit.csv
cat operator/audit.csv
python3 "$script_dir/../../day-053/setup/verify-workflow.py" operator
sha256sum -c operator/source-hashes.txt
test "$(find operator/entries -name '*.entry' | wc -l)" -eq 3
printf 'HANDOVER_ACCEPTED root=%s tip=%s entries=3 auditRows=4\n' "$root" "$tip"
