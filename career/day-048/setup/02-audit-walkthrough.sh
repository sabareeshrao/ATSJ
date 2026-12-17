mkdir -p build/audit/root/changed
printf abc > build/audit/root/inventory.zip
printf abd > build/audit/root/changed/inventory.zip
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/audit/root/inventory.zip build/audit/root/good.receipt CREATE
printf 'artifact\treceipt\nmissing.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\n../outside.zip\tgood.receipt\ninventory.zip\tmissing.receipt\ninventory.zip\tgood.receipt\n' > build/audit/mixed.tsv
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/RemediationSessionSummary.java packaged/src/main/java/com/atsj/survey/service/RemediationAuditCsv.java packaged/src/main/java/com/atsj/survey/cli/RemediationAuditDemo.java
java -cp build/packaged/main com.atsj.survey.cli.RemediationAuditDemo build/audit/root build/audit/mixed.tsv REVIEW-48 3 walkthrough build/audit/audit.csv > build/audit/summary.txt
cat build/audit/summary.txt
cat build/audit/audit.csv
python3 ../day-048/setup/verify-audit.py walkthrough build/audit/audit.csv build/audit/summary.txt
