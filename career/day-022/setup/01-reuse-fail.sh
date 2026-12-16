# Initial historical fixture attempts a second terminal operation on the same pipeline.
mkdir -p build/stream-probe
java -m jdk.compiler/com.sun.tools.javac.Main -d build/stream-probe packaged/fixtures/streams/StreamReuseProbe.java
java -cp build/stream-probe StreamReuseProbe
