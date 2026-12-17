java -cp build/packaged/main com.atsj.survey.cli.RemediationReviewDemo build/remediation/root build/remediation/mixed.tsv 256 > build/remediation/all.txt
cat build/remediation/all.txt
python3 ../day-045/setup/verify-remediation.py build/remediation/mixed.csv build/remediation/all.txt 256
java -cp build/packaged/main com.atsj.survey.cli.RemediationReviewDemo build/remediation/root build/remediation/mixed.tsv 0 > build/remediation/zero.txt
cat build/remediation/zero.txt
python3 ../day-045/setup/verify-remediation.py build/remediation/mixed.csv build/remediation/zero.txt 0
java -cp build/packaged/main com.atsj.survey.cli.RemediationReviewDemo build/remediation/root build/remediation/mixed.tsv 1 > build/remediation/top1.txt
cat build/remediation/top1.txt
python3 ../day-045/setup/verify-remediation.py build/remediation/mixed.csv build/remediation/top1.txt 1
