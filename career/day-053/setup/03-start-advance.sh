java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo start build/operator/artifacts build/operator/mixed.tsv REVIEW-53 2 build/operator/entries > build/operator/start.txt
cat build/operator/start.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo advance build/operator/entries "$(sed -n 's/^tip=//p' build/operator/start.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 3 build/operator/begin.tsv > build/operator/active.txt
cat build/operator/active.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo advance build/operator/entries "$(sed -n 's/^tip=//p' build/operator/active.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 3 build/operator/finish.tsv > build/operator/finished.txt
cat build/operator/finished.txt
sha256sum build/operator/entries/*.entry > build/operator/entry-hashes.txt
cat build/operator/entry-hashes.txt
