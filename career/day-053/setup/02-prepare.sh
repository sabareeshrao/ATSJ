mkdir -p build/operator/artifacts/changed build/operator/entries build/operator/incomplete
printf abc > build/operator/artifacts/inventory.zip
printf abd > build/operator/artifacts/changed/inventory.zip
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/operator/artifacts/inventory.zip build/operator/artifacts/good.receipt CREATE
printf 'artifact\treceipt\n../outside.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/operator/mixed.tsv
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-53\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect path\nREVIEW-53\t3\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect, "source"\n' > build/operator/begin.tsv
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-53\t2\t1\tCOMPLETE_REVIEW\tqa\t2026-12-17T10:00:00Z\tRecord disposition\nREVIEW-53\t3\t1\tDEFER\tqa\t2026-12-17T10:01:00Z\tAwait context\n' > build/operator/finish.tsv
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-53\t3\t2\tRESUME\tqa\t2026-12-17T11:00:00Z\tContext received\n' > build/operator/resume.tsv
head -n 2 build/operator/begin.tsv > build/operator/empty.tsv
sed 's/BEGIN_REVIEW/NOT_AN_ACTION/' build/operator/begin.tsv > build/operator/invalid.tsv
sha256sum build/operator/artifacts/inventory.zip build/operator/artifacts/changed/inventory.zip build/operator/artifacts/good.receipt > build/operator/source-hashes.txt
cat build/operator/mixed.tsv build/operator/begin.tsv build/operator/finish.tsv build/operator/resume.tsv
