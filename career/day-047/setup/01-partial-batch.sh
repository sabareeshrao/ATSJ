mkdir -p build/session-probes
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/session-probes packaged/fixtures/remediationsession/PartialBatchProbe.java
java -cp build/packaged/main:build/session-probes PartialBatchProbe
