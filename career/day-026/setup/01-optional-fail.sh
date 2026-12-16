mkdir -p build/optional-probe
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/optional-probe packaged/fixtures/optional/UnsafeOptionalProbe.java
java -cp build/packaged/main:build/optional-probe UnsafeOptionalProbe
