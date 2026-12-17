java -cp build/packaged/main com.atsj.survey.cli.ReceiptBatchDemo build/receipt-batch/valid/inventory.zip build/receipt-batch/valid/inventory.receipt build/receipt-batch/valid/inventory.zip build/receipt-batch/valid/inventory.receipt > build/receipt-batch/valid.txt
cat build/receipt-batch/valid.txt
python3 ../day-042/setup/verify-batch.py valid build/receipt-batch/valid.txt
