mkdir -p build/snapshot/root/changed
printf abc > build/snapshot/root/inventory.zip
printf abd > build/snapshot/root/changed/inventory.zip
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/snapshot/root/inventory.zip build/snapshot/root/good.receipt CREATE
printf 'artifact\treceipt\n../outside.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/snapshot/mixed.tsv
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-50\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect, "source" తెలుగు 😀\nREVIEW-50\t3\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/snapshot/begin.tsv
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/RemediationSession.java packaged/src/main/java/com/atsj/survey/service/RemediationSnapshotCodec.java packaged/src/main/java/com/atsj/survey/cli/RemediationSnapshotDemo.java
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo start build/snapshot/root build/snapshot/mixed.tsv REVIEW-50 2 build/snapshot/initial.session > build/snapshot/initial.txt
cat build/snapshot/initial.txt build/snapshot/initial.session
python3 ../day-050/setup/verify-snapshot.py initial build/snapshot/initial.session build/snapshot/initial.txt
sha256sum build/snapshot/initial.session
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo apply build/snapshot/initial.session build/snapshot/begin.tsv build/snapshot/active.session > build/snapshot/active.txt
cat build/snapshot/active.txt build/snapshot/active.session
python3 ../day-050/setup/verify-snapshot.py active build/snapshot/active.session build/snapshot/active.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo inspect build/snapshot/active.session > build/snapshot/inspect-active.txt
cat build/snapshot/inspect-active.txt
python3 ../day-050/setup/verify-snapshot.py inspect-active build/snapshot/active.session build/snapshot/inspect-active.txt
sha256sum build/snapshot/initial.session build/snapshot/active.session
