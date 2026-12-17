java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/InventoryZipExportDemo.java
java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 0 build/zip-exports/mixed.zip CREATE
java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/mixed.tsv 0 > build/zip-exports/legacy.csv
python3 ../day-038/setup/verify-zip.py mixed build/zip-exports/mixed.zip build/zip-exports/legacy.csv
java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/large-totals.tsv 0 build/zip-exports/big.zip CREATE
python3 ../day-038/setup/verify-zip.py big build/zip-exports/big.zip
