mkdir -p build/receipt-v1/altered
cp build/receipt-v1/inventory.zip build/receipt-v1/altered/inventory.zip
python3 -c "from pathlib import Path; p=Path('build/receipt-v1/altered/inventory.zip'); b=bytearray(p.read_bytes()); b[0]^=1; p.write_bytes(b)"
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo verify build/receipt-v1/altered/inventory.zip build/receipt-v1/inventory.receipt
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/receipt-v1/inventory.zip build/receipt-v1/inventory.zip REPLACE
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo verify build/receipt-v1/inventory.zip build/receipt-v1/inventory.receipt
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/receipt-v1/inventory.zip build/receipt-v1/inventory.receipt REPLACE
python3 ../day-041/setup/verify-receipt-v1.py build/receipt-v1/inventory.zip build/receipt-v1/inventory.receipt
