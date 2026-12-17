mkdir -p build/remediation/root/changed build/remediation-probes
printf abc > build/remediation/root/inventory.zip
printf abd > build/remediation/root/changed/inventory.zip
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/remediation/root/inventory.zip build/remediation/root/good.receipt CREATE
printf 'ATSJ-RECEIPT/2\n' > build/remediation/root/bad.receipt
printf 'artifact\treceipt\ninventory.zip\tbad.receipt\nmissing.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\ninventory.zip\tmissing.receipt\ninventory.zip\tgood.receipt\n../outside.zip\tgood.receipt\none-column\n/absolute.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/remediation/mixed.tsv
java -cp build/packaged/main com.atsj.survey.cli.ManifestValidationReportDemo build/remediation/root build/remediation/mixed.tsv build/remediation/mixed.csv > build/remediation/source-summary.txt
cat build/remediation/mixed.csv
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/remediation-probes packaged/fixtures/remediation/FirstKReviewProbe.java
java -cp build/packaged/main:build/remediation-probes FirstKReviewProbe build/remediation/root build/remediation/mixed.tsv
