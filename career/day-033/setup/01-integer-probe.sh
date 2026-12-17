mkdir -p build/integer-probes
java -m jdk.compiler/com.sun.tools.javac.Main -d build/integer-probes packaged/fixtures/integer/BigIntegerProbe.java
java -cp build/integer-probes BigIntegerProbe
