make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'
mkdir -p build/optional-probe
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/optional-probe packaged/fixtures/optional/SafeOptionalProbe.java
java -cp build/packaged/main:build/optional-probe SafeOptionalProbe
