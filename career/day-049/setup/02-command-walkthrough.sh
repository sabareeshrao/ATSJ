mkdir -p build/commands/root/changed
printf abc > build/commands/root/inventory.zip
printf abd > build/commands/root/changed/inventory.zip
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/commands/root/inventory.zip build/commands/root/good.receipt CREATE
printf 'artifact\treceipt\n../outside.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/commands/mixed.tsv
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/DecisionCommandFile.java packaged/src/main/java/com/atsj/survey/service/DecisionCommandApplication.java packaged/src/main/java/com/atsj/survey/cli/DecisionCommandDemo.java
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect, "source" తెలుగు 😀\nREVIEW-49\t3\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/commands/valid.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/defect.tsv > build/commands/mixed.txt
cat build/commands/mixed.txt
python3 ../day-049/setup/verify-commands.py mixed build/commands/mixed.txt
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/valid.tsv > build/commands/valid.txt
cat build/commands/valid.txt
python3 ../day-049/setup/verify-commands.py valid build/commands/valid.txt
