java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/CsvFilePublisher.java
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/publication-probes packaged/fixtures/publication/PublicationProbe.java
java -cp build/packaged/main:build/publication-probes PublicationProbe build/published/defect.csv
