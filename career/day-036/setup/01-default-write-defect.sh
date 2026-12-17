mkdir -p build/publication-probes build/published
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -d build/publication-probes packaged/fixtures/publication/DefaultWriteDefectProbe.java
java -cp build/publication-probes DefaultWriteDefectProbe build/published/defect.csv
