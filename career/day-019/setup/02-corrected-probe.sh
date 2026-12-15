# Corrected Page.from(List<? extends T>, ...) signature.
make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'
mkdir -p build/variance
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/variance packaged/fixtures/generics/PageVarianceProbe.java
java -cp build/packaged/main:build/variance PageVarianceProbe
