java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyCsvExport.java
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/csv-probes packaged/fixtures/csv/CsvRoundTripFixture.java
mkdir -p build/csv-exports
java -cp build/packaged/main:build/csv-probes CsvRoundTripFixture > build/csv-exports/edge.csv
python3 ../day-035/setup/verify-csv.py edge build/csv-exports/edge.csv
