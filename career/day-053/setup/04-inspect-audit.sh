java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo inspect build/operator/entries "$(sed -n 's/^tip=//p' build/operator/finished.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 2
java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo audit build/operator/entries "$(sed -n 's/^tip=//p' build/operator/finished.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 2 build/operator/audit.csv
cat build/operator/audit.csv
sha256sum build/operator/audit.csv > build/operator/audit-hash.txt
