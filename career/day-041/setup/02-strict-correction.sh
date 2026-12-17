java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ArtifactReceiptCodec.java packaged/src/main/java/com/atsj/survey/cli/ArtifactReceiptFileDemo.java
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo verify build/receipt-v1/absent.zip build/receipt-v1/duplicate.receipt
