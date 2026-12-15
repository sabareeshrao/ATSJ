# Initial Page.from(List<T>, ...) signature, prior to the wildcard correction.
# From career/project, run each command individually; second intentionally fails.
make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'
mkdir -p build/variance
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/variance packaged/fixtures/generics/PageVarianceProbe.java
