java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ZipCsvPublisher.java
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/zip-probes packaged/fixtures/zipcsv/FinishedZipProbe.java
java -cp build/packaged/main:build/zip-probes FinishedZipProbe build/zip-exports/finished.zip
python3 ../day-038/setup/verify-zip.py empty build/zip-exports/finished.zip
