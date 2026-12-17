java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo advance build/operator/incomplete "$(sed -n 's/^tip=//p' build/operator/finished.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 3 build/operator/resume.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo audit build/operator/incomplete "$(sed -n 's/^tip=//p' build/operator/finished.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 3 build/operator/unverified.csv
java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo advance build/operator/entries "$(sed -n 's/^tip=//p' build/operator/finished.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 2 build/operator/no-such-commands.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo advance build/operator/entries "$(sed -n 's/^tip=//p' build/operator/finished.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 3 build/operator/begin.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo advance build/operator/entries "$(sed -n 's/^tip=//p' build/operator/finished.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 3 build/operator/invalid.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo advance build/operator/entries "$(sed -n 's/^tip=//p' build/operator/finished.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 3 build/operator/empty.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo advance build/operator/entries "$(sed -n 's/^tip=//p' build/operator/active.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 3 build/operator/finish.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationOperatorDemo audit build/operator/entries "$(sed -n 's/^tip=//p' build/operator/finished.txt)" "$(sed -n 's/^root=//p' build/operator/start.txt)" 2 build/operator/audit.csv
test ! -e build/operator/unverified.csv && echo 'No unverified audit file'
find build/operator/incomplete -type f | LC_ALL=C sort > build/operator/incomplete-after.txt
cmp build/operator/incomplete-before.txt build/operator/incomplete-after.txt && echo 'Incomplete directory unchanged'
sha256sum -c build/operator/entry-hashes.txt
sha256sum -c build/operator/audit-hash.txt
sha256sum -c build/operator/source-hashes.txt
test "$(find build/operator/entries -name '*.entry' | wc -l)" -eq 3 && echo 'Exactly three accepted entries retained'
