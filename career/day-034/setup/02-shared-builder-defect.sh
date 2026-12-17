java -m jdk.compiler/com.sun.tools.javac.Main -d build/text-probes packaged/fixtures/text/SharedBuilderDefectProbe.java
java -cp build/text-probes SharedBuilderDefectProbe
