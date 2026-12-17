java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/CsvFilePublisher.java packaged/src/main/java/com/atsj/survey/service/StreamingSurveyCsv.java packaged/src/main/java/com/atsj/survey/service/StreamingCsvFilePublisher.java
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/stream-probes packaged/fixtures/streamcsv/ClosedBufferProbe.java
java -cp build/packaged/main:build/stream-probes ClosedBufferProbe build/streamed/closed.csv
python3 ../day-035/setup/verify-csv.py empty build/streamed/closed.csv
