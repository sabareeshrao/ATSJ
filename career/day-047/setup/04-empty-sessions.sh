printf 'artifact\treceipt\ninventory.zip\tgood.receipt\n' > build/session/valid.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/valid.tsv REVIEW-47 2 empty > build/session/all-match.txt
cat build/session/all-match.txt
python3 ../day-047/setup/verify-session.py all-match build/session/all-match.txt
printf 'artifact\treceipt\n' > build/session/empty.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/empty.tsv REVIEW-47 2 empty > build/session/empty.txt
cat build/session/empty.txt
python3 ../day-047/setup/verify-session.py all-match build/session/empty.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 0 empty > build/session/zero.txt
cat build/session/zero.txt
python3 ../day-047/setup/verify-session.py zero build/session/zero.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 empty > build/session/noop.txt
cat build/session/noop.txt
python3 ../day-047/setup/verify-session.py noop build/session/noop.txt
