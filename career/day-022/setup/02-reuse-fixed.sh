# Correct the second terminal operation to use a fresh pipeline, then recompile.
java -m jdk.compiler/com.sun.tools.javac.Main -d build/stream-probe packaged/fixtures/streams/StreamReuseProbe.java
java -cp build/stream-probe StreamReuseProbe
