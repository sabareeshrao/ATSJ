printf 'artifact\treceipt\r\nvalid/inventory.zip\tvalid/inventory.receipt\r\nvalid/inventory.zip\tvalid/inventory.receipt' > build/request-manifest/valid.tsv
java -cp build/packaged/main com.atsj.survey.cli.ReceiptManifestDemo build/request-manifest/root build/request-manifest/valid.tsv > build/request-manifest/valid.txt
cat build/request-manifest/valid.txt
python3 ../day-043/setup/verify-manifest-summary.py valid build/request-manifest/valid.txt
