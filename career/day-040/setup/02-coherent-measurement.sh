java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ArtifactSha256.java packaged/src/main/java/com/atsj/survey/domain/ArtifactReceipt.java packaged/src/main/java/com/atsj/survey/service/ArtifactReceiptService.java packaged/src/main/java/com/atsj/survey/cli/ArtifactReceiptDemo.java
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptDemo observe build/receipts/changed.bin > build/receipts/coherent.txt
cat build/receipts/coherent.txt
python3 ../day-040/setup/verify-receipt.py build/receipts/changed.bin build/receipts/coherent.txt
