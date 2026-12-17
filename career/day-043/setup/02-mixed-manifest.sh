java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/BatchRequestManifest.java packaged/src/main/java/com/atsj/survey/cli/ReceiptManifestDemo.java
java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 0 build/request-manifest/root/valid/inventory.zip CREATE
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/request-manifest/root/valid/inventory.zip build/request-manifest/root/valid/inventory.receipt CREATE
printf outside > build/request-manifest/outside.zip
ln -s ../outside.zip build/request-manifest/root/link.zip
printf 'ATSJ-RECEIPT/2\n' > build/request-manifest/root/invalid.receipt
printf 'artifact\treceipt\nvalid/inventory.zip\tvalid/inventory.receipt\n../outside.zip\tvalid/inventory.receipt\n/absolute.zip\tvalid/inventory.receipt\none-column\nlink.zip\tvalid/inventory.receipt\n\nmissing.zip\tvalid/inventory.receipt\nvalid/inventory.zip\tinvalid.receipt\nvalid/inventory.zip\tvalid/inventory.receipt\n' > build/request-manifest/mixed.tsv
java -cp build/packaged/main com.atsj.survey.cli.ReceiptManifestDemo build/request-manifest/root build/request-manifest/mixed.tsv > build/request-manifest/mixed.txt
cat build/request-manifest/mixed.txt
python3 ../day-043/setup/verify-manifest-summary.py mixed build/request-manifest/mixed.txt
