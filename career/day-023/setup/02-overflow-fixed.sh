java -m jdk.compiler/com.sun.tools.javac.Main -d build/numeric-probe packaged/fixtures/numeric/PrimitiveTotalsProbe.java
java -cp build/numeric-probe PrimitiveTotalsProbe
