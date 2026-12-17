mkdir -p build/zip-probes build/zip-exports
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -d build/zip-probes packaged/fixtures/zipcsv/UnfinishedZipProbe.java
java -cp build/zip-probes UnfinishedZipProbe build/zip-exports/unfinished.zip
