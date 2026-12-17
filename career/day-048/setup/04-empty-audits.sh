java -cp build/packaged/main com.atsj.survey.cli.RemediationAuditDemo build/audit/root build/audit/mixed.tsv REVIEW-48 3 empty build/audit/initial.csv > build/audit/initial.txt
cat build/audit/initial.txt build/audit/initial.csv
python3 ../day-048/setup/verify-audit.py initial build/audit/initial.csv build/audit/initial.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationAuditDemo build/audit/root build/audit/mixed.tsv REVIEW-48 0 empty build/audit/zero.csv > build/audit/zero.txt
cat build/audit/zero.txt build/audit/zero.csv
python3 ../day-048/setup/verify-audit.py zero build/audit/zero.csv build/audit/zero.txt
printf 'artifact\treceipt\n' > build/audit/empty.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationAuditDemo build/audit/root build/audit/empty.tsv REVIEW-48 3 empty build/audit/empty.csv > build/audit/empty.txt
cat build/audit/empty.txt build/audit/empty.csv
python3 ../day-048/setup/verify-audit.py empty build/audit/empty.csv build/audit/empty.txt
printf 'artifact\treceipt\ninventory.zip\tgood.receipt\n' > build/audit/valid.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationAuditDemo build/audit/root build/audit/valid.tsv REVIEW-48 3 empty build/audit/valid.csv > build/audit/valid.txt
cat build/audit/valid.txt build/audit/valid.csv
python3 ../day-048/setup/verify-audit.py all-match build/audit/valid.csv build/audit/valid.txt
