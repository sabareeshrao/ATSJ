java -m jdk.compiler/com.sun.tools.javac.Main -d build/text-probes packaged/fixtures/text/RawIdentifierDefectProbe.java
java -cp build/text-probes RawIdentifierDefectProbe
