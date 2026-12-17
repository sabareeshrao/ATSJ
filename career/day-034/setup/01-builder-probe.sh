mkdir -p build/text-probes
java -m jdk.compiler/com.sun.tools.javac.Main -d build/text-probes packaged/fixtures/text/BuilderSemanticsProbe.java
java -cp build/text-probes BuilderSemanticsProbe
