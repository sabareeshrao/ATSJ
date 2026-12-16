mkdir -p build/numeric-probe
java -m jdk.compiler/com.sun.tools.javac.Main -d build/numeric-probe packaged/fixtures/numeric/PrimitiveTotalsBrokenProbe.java
java -cp build/numeric-probe PrimitiveTotalsBrokenProbe
