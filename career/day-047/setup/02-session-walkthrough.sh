mkdir -p build/session/root/changed
printf abc > build/session/root/inventory.zip
printf abd > build/session/root/changed/inventory.zip
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/session/root/inventory.zip build/session/root/good.receipt CREATE
printf 'artifact\treceipt\nmissing.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\n../outside.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/session/mixed.tsv
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/RemediationSession.java packaged/src/main/java/com/atsj/survey/cli/RemediationSessionDemo.java
java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 illegal > build/session/illegal.txt
cat build/session/illegal.txt
python3 ../day-047/setup/verify-session.py illegal build/session/illegal.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 success > build/session/success.txt
cat build/session/success.txt
python3 ../day-047/setup/verify-session.py success build/session/success.txt
