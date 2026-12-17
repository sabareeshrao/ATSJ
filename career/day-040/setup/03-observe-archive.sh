java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 0 build/receipts/inventory.zip CREATE
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptDemo observe build/receipts/inventory.zip > build/receipts/reference.txt
cat build/receipts/reference.txt
python3 ../day-040/setup/verify-receipt.py build/receipts/inventory.zip build/receipts/reference.txt
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptDemo verify build/receipts/inventory.zip "$(sed -n 's/^filename=//p' build/receipts/reference.txt)" "$(sed -n 's/^bytes=//p' build/receipts/reference.txt)" "$(sed -n 's/^sha256=//p' build/receipts/reference.txt)" "$(sed -n 's/^observedAt=//p' build/receipts/reference.txt)" "$(sed -n 's/^provenance=//p' build/receipts/reference.txt)"
