java -m jdk.compiler/com.sun.tools.javac.Main -d build/decimal-probes packaged/fixtures/decimal/PrematureRoundProbe.java
java -cp build/decimal-probes PrematureRoundProbe
