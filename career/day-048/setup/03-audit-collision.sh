cp build/audit/audit.csv build/audit/before.csv
sha256sum build/audit/audit.csv
java -cp build/packaged/main com.atsj.survey.cli.RemediationAuditDemo build/audit/root build/audit/mixed.tsv REVIEW-48 3 empty build/audit/audit.csv
sha256sum build/audit/audit.csv
cmp build/audit/before.csv build/audit/audit.csv && echo 'Existing audit bytes unchanged'
find build/audit -maxdepth 1 -name '.atsj-export-*.tmp' | wc -l
python3 ../day-048/setup/verify-audit.py walkthrough build/audit/audit.csv build/audit/summary.txt
