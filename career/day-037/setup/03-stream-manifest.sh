java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/InventoryStreamingCsvDemo.java
java -cp build/packaged/main com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/mixed.tsv 0 build/streamed/mixed.csv CREATE
python3 ../day-035/setup/verify-csv.py mixed build/streamed/mixed.csv
java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/mixed.tsv 0 > build/streamed/legacy.csv
cmp build/streamed/mixed.csv build/streamed/legacy.csv
java -cp build/packaged/main com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/large-totals.tsv 0 build/streamed/big.csv CREATE
python3 ../day-035/setup/verify-csv.py big build/streamed/big.csv
