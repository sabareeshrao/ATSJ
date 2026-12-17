mkdir -p build/receipt-probes build/receipts
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/receipt-probes packaged/fixtures/receipt/TwoPassReceiptDefectProbe.java
java -cp build/packaged/main:build/receipt-probes TwoPassReceiptDefectProbe build/receipts/changed.bin
