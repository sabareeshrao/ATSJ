java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 0 build/receipt-v1/inventory.zip CREATE
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/receipt-v1/inventory.zip build/receipt-v1/inventory.receipt CREATE
cat build/receipt-v1/inventory.receipt
python3 ../day-041/setup/verify-receipt-v1.py build/receipt-v1/inventory.zip build/receipt-v1/inventory.receipt
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo verify build/receipt-v1/inventory.zip build/receipt-v1/inventory.receipt
