printf 'artifact\treceipt\ninventory.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/validation-report/valid.tsv
java -cp build/packaged/main com.atsj.survey.cli.ManifestValidationReportDemo build/validation-report/root build/validation-report/valid.tsv build/validation-report/valid.csv > build/validation-report/valid.txt
cat build/validation-report/valid.csv
cat build/validation-report/valid.txt
python3 ../day-044/setup/verify-report.py valid build/validation-report/valid.csv build/validation-report/valid.txt
printf 'artifact\treceipt\n' > build/validation-report/empty.tsv
java -cp build/packaged/main com.atsj.survey.cli.ManifestValidationReportDemo build/validation-report/root build/validation-report/empty.tsv build/validation-report/empty.csv > build/validation-report/empty.txt
cat build/validation-report/empty.csv
cat build/validation-report/empty.txt
python3 ../day-044/setup/verify-report.py empty build/validation-report/empty.csv build/validation-report/empty.txt
