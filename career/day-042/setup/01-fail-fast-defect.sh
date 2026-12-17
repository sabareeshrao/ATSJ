mkdir -p build/batch-probes build/receipt-batch/valid build/receipt-batch/changed
java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 0 build/receipt-batch/valid/inventory.zip CREATE
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/receipt-batch/valid/inventory.zip build/receipt-batch/valid/inventory.receipt CREATE
printf 'ATSJ-RECEIPT/2\n' > build/receipt-batch/invalid.receipt
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/batch-probes packaged/fixtures/receiptbatch/FailFastReceiptProbe.java
java -cp build/packaged/main:build/batch-probes FailFastReceiptProbe build/receipt-batch/valid/inventory.receipt build/receipt-batch/invalid.receipt build/receipt-batch/valid/inventory.receipt
