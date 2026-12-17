mkdir -p build/decimal-probes
java -m jdk.compiler/com.sun.tools.javac.Main -d build/decimal-probes packaged/fixtures/decimal/DecimalPrecisionProbe.java
java -cp build/decimal-probes DecimalPrecisionProbe
