printf 'artifact\treceipt\ninventory.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/remediation/valid.tsv
java -cp build/packaged/main com.atsj.survey.cli.ManifestValidationReportDemo build/remediation/root build/remediation/valid.tsv build/remediation/valid.csv
java -cp build/packaged/main com.atsj.survey.cli.RemediationReviewDemo build/remediation/root build/remediation/valid.tsv 3 > build/remediation/valid.txt
cat build/remediation/valid.txt
python3 ../day-045/setup/verify-remediation.py build/remediation/valid.csv build/remediation/valid.txt 3
printf 'artifact\treceipt\n' > build/remediation/empty.tsv
java -cp build/packaged/main com.atsj.survey.cli.ManifestValidationReportDemo build/remediation/root build/remediation/empty.tsv build/remediation/empty.csv
java -cp build/packaged/main com.atsj.survey.cli.RemediationReviewDemo build/remediation/root build/remediation/empty.tsv 3 > build/remediation/empty.txt
cat build/remediation/empty.txt
python3 ../day-045/setup/verify-remediation.py build/remediation/empty.csv build/remediation/empty.txt 3
java -cp build/packaged/main com.atsj.survey.cli.RemediationReviewDemo build/remediation/root build/remediation/nonexistent.tsv -1
java -cp build/packaged/main com.atsj.survey.cli.RemediationReviewDemo build/remediation/root build/remediation/nonexistent.tsv 257
java -cp build/packaged/main com.atsj.survey.cli.RemediationReviewDemo build/remediation/root build/remediation/nonexistent.tsv invalid
