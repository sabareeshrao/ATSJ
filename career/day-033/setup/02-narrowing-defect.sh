java -m jdk.compiler/com.sun.tools.javac.Main -d build/integer-probes packaged/fixtures/integer/NarrowingDefectProbe.java
java -cp build/integer-probes NarrowingDefectProbe
