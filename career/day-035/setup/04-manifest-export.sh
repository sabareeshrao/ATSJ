java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/InventoryCsvExportDemo.java
java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/mixed.tsv 0 > build/csv-exports/mixed.csv
java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/mixed.tsv 5 > build/csv-exports/filtered.csv
java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/large-totals.tsv 0 > build/csv-exports/big.csv
java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/mixed.tsv 100 > build/csv-exports/empty.csv
