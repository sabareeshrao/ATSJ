printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-50\t2\t1\tCOMPLETE_REVIEW\tqa\t2026-12-17T10:00:00Z\tRecord disposition\nREVIEW-50\t3\t1\tDEFER\tqa\t2026-12-17T10:01:00Z\tAwait context\n' > build/snapshot/next.tsv
sha256sum build/snapshot/initial.session build/snapshot/active.session
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo apply build/snapshot/active.session build/snapshot/next.tsv build/snapshot/finished.session > build/snapshot/finished.txt
cat build/snapshot/finished.txt build/snapshot/finished.session
python3 ../day-050/setup/verify-snapshot.py finished build/snapshot/finished.session build/snapshot/finished.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo inspect build/snapshot/finished.session > build/snapshot/inspect-finished.txt
cat build/snapshot/inspect-finished.txt
python3 ../day-050/setup/verify-snapshot.py inspect-finished build/snapshot/finished.session build/snapshot/inspect-finished.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo apply build/snapshot/finished.session build/snapshot/begin.tsv build/snapshot/stale.session > build/snapshot/stale.txt
cat build/snapshot/stale.txt
python3 ../day-050/setup/verify-snapshot.py stale build/snapshot/finished.session build/snapshot/stale.txt
test ! -e build/snapshot/stale.session && echo 'No successor file from stale decision'
sha256sum build/snapshot/initial.session build/snapshot/active.session build/snapshot/finished.session
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo apply build/snapshot/active.session build/snapshot/next.tsv build/snapshot/finished.session
sha256sum build/snapshot/initial.session build/snapshot/active.session build/snapshot/finished.session
find build/snapshot -maxdepth 1 -name '.atsj-export-*.tmp' | wc -l
