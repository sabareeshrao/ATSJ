cp "build/operator/entries/$(sed -n 's/^tip=//p' build/operator/active.txt).entry" "build/operator/entries/$(sed -n 's/^tip=//p' build/operator/finished.txt).entry" build/operator/incomplete/
test ! -e "build/operator/incomplete/$(sed -n 's/^root=//p' build/operator/start.txt).entry" && echo 'Trusted root intentionally absent'
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance "build/operator/incomplete/$(sed -n 's/^tip=//p' build/operator/finished.txt).entry" "$(sed -n 's/^tip=//p' build/operator/finished.txt)" build/operator/resume.tsv build/operator/unanchored-probe.entry
test -s build/operator/unanchored-probe.entry && echo 'DEFECT SCENARIO: single-edge publication cannot establish complete ancestry'
find build/operator/incomplete -type f | LC_ALL=C sort > build/operator/incomplete-before.txt
