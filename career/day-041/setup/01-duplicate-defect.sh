mkdir -p build/codec-probes build/receipt-v1
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -d build/codec-probes packaged/fixtures/receiptcodec/DuplicateReceiptProbe.java
java -cp build/codec-probes DuplicateReceiptProbe build/receipt-v1/duplicate.receipt
