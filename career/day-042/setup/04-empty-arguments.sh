java -cp build/packaged/main com.atsj.survey.cli.ReceiptBatchDemo > build/receipt-batch/empty.txt
cat build/receipt-batch/empty.txt
python3 ../day-042/setup/verify-batch.py empty build/receipt-batch/empty.txt
java -cp build/packaged/main com.atsj.survey.cli.ReceiptBatchDemo build/receipt-batch/valid/inventory.zip
