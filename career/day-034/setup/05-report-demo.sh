java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/InventoryTextReportDemo.java
java -cp build/packaged/main com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/mixed.tsv 0
java -cp build/packaged/main com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/mixed.tsv 5
java -cp build/packaged/main com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/large-totals.tsv 0
