java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/InventoryCsvFileDemo.java
java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 0 build/published/mixed.csv CREATE
python3 ../day-035/setup/verify-csv.py mixed build/published/mixed.csv
