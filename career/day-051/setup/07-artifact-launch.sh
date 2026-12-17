java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/large-totals.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/large-totals.tsv 0
mkdir -p build/csv-exports
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/large-totals.tsv 0 > build/csv-exports/jar-big.csv
python3 ../day-035/setup/verify-csv.py big build/csv-exports/jar-big.csv
mkdir -p build/published
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 0 build/published/jar.csv CREATE
python3 ../day-035/setup/verify-csv.py mixed build/published/jar.csv
mkdir -p build/streamed
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/mixed.tsv 0 build/streamed/jar.csv CREATE
python3 ../day-035/setup/verify-csv.py mixed build/streamed/jar.csv
mkdir -p build/zip-exports
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 0 build/zip-exports/jar.zip CREATE
python3 ../day-038/setup/verify-zip.py mixed build/zip-exports/jar.zip
mkdir -p build/digests
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactDigestDemo hash build/zip-exports/jar.zip > build/digests/jar.sha256
python3 ../day-039/setup/verify-digest.py build/zip-exports/jar.zip build/digests/jar.sha256
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactDigestDemo verify build/zip-exports/jar.zip "$(cat build/digests/jar.sha256)"
mkdir -p build/receipts
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptDemo observe build/zip-exports/jar.zip > build/receipts/jar.txt
cat build/receipts/jar.txt
python3 ../day-040/setup/verify-receipt.py build/zip-exports/jar.zip build/receipts/jar.txt
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptDemo verify build/zip-exports/jar.zip "$(sed -n 's/^filename=//p' build/receipts/jar.txt)" "$(sed -n 's/^bytes=//p' build/receipts/jar.txt)" "$(sed -n 's/^sha256=//p' build/receipts/jar.txt)" "$(sed -n 's/^observedAt=//p' build/receipts/jar.txt)" "$(sed -n 's/^provenance=//p' build/receipts/jar.txt)"
mkdir -p build/receipt-v1
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/zip-exports/jar.zip build/receipt-v1/jar.receipt CREATE
python3 ../day-041/setup/verify-receipt-v1.py build/zip-exports/jar.zip build/receipt-v1/jar.receipt
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo verify build/zip-exports/jar.zip build/receipt-v1/jar.receipt
mkdir -p build/receipt-batch
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ReceiptBatchDemo build/zip-exports/jar.zip build/receipt-v1/jar.receipt build/zip-exports/jar.zip build/receipt-v1/jar.receipt > build/receipt-batch/jar.txt
cat build/receipt-batch/jar.txt
python3 ../day-042/setup/verify-batch.py valid build/receipt-batch/jar.txt
mkdir -p build/request-manifest
printf 'artifact\treceipt\nzip-exports/jar.zip\treceipt-v1/jar.receipt\nzip-exports/jar.zip\treceipt-v1/jar.receipt\n' > build/request-manifest/jar.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ReceiptManifestDemo build build/request-manifest/jar.tsv > build/request-manifest/jar.txt
cat build/request-manifest/jar.txt
python3 ../day-043/setup/verify-manifest-summary.py valid build/request-manifest/jar.txt
mkdir -p build/validation-report
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ManifestValidationReportDemo build build/request-manifest/jar.tsv build/validation-report/jar.csv > build/validation-report/jar.txt
cat build/validation-report/jar.csv
cat build/validation-report/jar.txt
python3 ../day-044/setup/verify-report.py valid build/validation-report/jar.csv build/validation-report/jar.txt
mkdir -p build/remediation
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationReviewDemo build build/request-manifest/jar.tsv 3 > build/remediation/jar.txt
cat build/remediation/jar.txt
python3 ../day-045/setup/verify-remediation.py build/validation-report/jar.csv build/remediation/jar.txt 3
mkdir -p build/lifecycle
printf 'artifact\treceipt\nmissing.zip\treceipt-v1/jar.receipt\nzip-exports/jar.zip\tmissing.receipt\n../outside.zip\treceipt-v1/jar.receipt\nzip-exports/jar.zip\treceipt-v1/jar.receipt\n' > build/lifecycle/jar.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLifecycleDemo build build/lifecycle/jar.tsv REVIEW-46 walkthrough > build/lifecycle/jar.txt
cat build/lifecycle/jar.txt
python3 ../day-046/setup/verify-lifecycle.py walkthrough build/lifecycle/jar.txt
mkdir -p build/session/root/changed
printf abc > build/session/root/inventory.zip
printf abd > build/session/root/changed/inventory.zip
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/session/root/inventory.zip build/session/root/good.receipt CREATE
printf 'artifact\treceipt\nmissing.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\n../outside.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/session/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 conflict > build/session/jar-conflict.txt
cat build/session/jar-conflict.txt
python3 ../day-047/setup/verify-session.py conflict build/session/jar-conflict.txt
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 success > build/session/jar-success.txt
cat build/session/jar-success.txt
python3 ../day-047/setup/verify-session.py success build/session/jar-success.txt
mkdir -p build/audit/root/changed
printf abc > build/audit/root/inventory.zip
printf abd > build/audit/root/changed/inventory.zip
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/audit/root/inventory.zip build/audit/root/good.receipt CREATE
printf 'artifact\treceipt\nmissing.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\n../outside.zip\tgood.receipt\ninventory.zip\tmissing.receipt\ninventory.zip\tgood.receipt\n' > build/audit/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationAuditDemo build/audit/root build/audit/mixed.tsv REVIEW-48 3 walkthrough build/audit/jar-audit.csv > build/audit/jar-summary.txt
cat build/audit/jar-summary.txt build/audit/jar-audit.csv
python3 ../day-048/setup/verify-audit.py walkthrough build/audit/jar-audit.csv build/audit/jar-summary.txt
mkdir -p build/commands/root/changed
printf abc > build/commands/root/inventory.zip
printf abd > build/commands/root/changed/inventory.zip
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/commands/root/inventory.zip build/commands/root/good.receipt CREATE
printf 'artifact\treceipt\n../outside.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/commands/mixed.tsv
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect, "source" తెలుగు 😀\nREVIEW-49\t3\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/commands/valid.tsv
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\nREVIEW-49\tbad\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/commands/defect.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/valid.tsv > build/commands/valid.txt
cat build/commands/valid.txt
python3 ../day-049/setup/verify-commands.py valid build/commands/valid.txt
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/defect.tsv > build/commands/mixed.txt
cat build/commands/mixed.txt
python3 ../day-049/setup/verify-commands.py mixed build/commands/mixed.txt
mkdir -p build/snapshot/root/changed
printf abc > build/snapshot/root/inventory.zip
printf abd > build/snapshot/root/changed/inventory.zip
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/snapshot/root/inventory.zip build/snapshot/root/good.receipt CREATE
printf 'artifact\treceipt\n../outside.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/snapshot/mixed.tsv
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-50\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect, "source" తెలుగు 😀\nREVIEW-50\t3\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/snapshot/begin.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSnapshotDemo start build/snapshot/root build/snapshot/mixed.tsv REVIEW-50 2 build/snapshot/initial.session > build/snapshot/initial.txt
cat build/snapshot/initial.txt build/snapshot/initial.session
python3 ../day-050/setup/verify-snapshot.py initial build/snapshot/initial.session build/snapshot/initial.txt
sha256sum build/snapshot/initial.session
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSnapshotDemo apply build/snapshot/initial.session build/snapshot/begin.tsv build/snapshot/active.session > build/snapshot/active.txt
cat build/snapshot/active.txt build/snapshot/active.session
python3 ../day-050/setup/verify-snapshot.py active build/snapshot/active.session build/snapshot/active.txt
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSnapshotDemo inspect build/snapshot/active.session > build/snapshot/inspect-active.txt
cat build/snapshot/inspect-active.txt
python3 ../day-050/setup/verify-snapshot.py inspect-active build/snapshot/active.session build/snapshot/inspect-active.txt
sha256sum build/snapshot/initial.session build/snapshot/active.session
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-50\t2\t1\tCOMPLETE_REVIEW\tqa\t2026-12-17T10:00:00Z\tRecord disposition\nREVIEW-50\t3\t1\tDEFER\tqa\t2026-12-17T10:01:00Z\tAwait context\n' > build/snapshot/next.tsv
sha256sum build/snapshot/initial.session build/snapshot/active.session
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSnapshotDemo apply build/snapshot/active.session build/snapshot/next.tsv build/snapshot/finished.session > build/snapshot/finished.txt
cat build/snapshot/finished.txt build/snapshot/finished.session
python3 ../day-050/setup/verify-snapshot.py finished build/snapshot/finished.session build/snapshot/finished.txt
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSnapshotDemo inspect build/snapshot/finished.session > build/snapshot/inspect-finished.txt
cat build/snapshot/inspect-finished.txt
python3 ../day-050/setup/verify-snapshot.py inspect-finished build/snapshot/finished.session build/snapshot/inspect-finished.txt
mkdir -p build/lineage
sed 's/Inspect mismatch/Different mismatch reason/' build/snapshot/begin.tsv > build/lineage/sibling.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo root build/snapshot/initial.session build/lineage/root.entry
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/snapshot/begin.tsv build/lineage/active.entry
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/lineage/sibling.tsv build/lineage/sibling.entry
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/snapshot/next.tsv build/lineage/finished.entry
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/lineage/active.entry
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/finished.entry
python3 ../day-051/setup/verify-lineage.py build/lineage/root.entry build/lineage/active.entry build/lineage/sibling.entry build/lineage/finished.entry build/snapshot/initial.session build/snapshot/active.session build/snapshot/finished.session
cat build/lineage/finished.entry
sh ../day-018/setup/11-verify-archive.sh
