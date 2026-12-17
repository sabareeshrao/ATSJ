mkdir -p build/stream-probes build/streamed
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -d build/stream-probes packaged/fixtures/streamcsv/UnclosedBufferProbe.java
java -cp build/stream-probes UnclosedBufferProbe build/streamed/premature.csv
