mkdir -p build/validation-report/root/changed build/report-probes
printf abc > build/validation-report/root/inventory.zip
printf abd > build/validation-report/root/changed/inventory.zip
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/validation-report/root/inventory.zip build/validation-report/root/good.receipt CREATE
printf 'ATSJ-RECEIPT/2\n' > build/validation-report/root/bad.receipt
printf 'artifact\treceipt\ninventory.zip\tgood.receipt\n../escape.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\ninventory.zip\tmissing.receipt\ninventory.zip\tbad.receipt\ninventory.zip\tgood.receipt\n' > build/validation-report/mixed.tsv
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/report-probes packaged/fixtures/validationreport/AcceptedOnlyReportProbe.java
java -cp build/packaged/main:build/report-probes AcceptedOnlyReportProbe build/validation-report/root build/validation-report/mixed.tsv
