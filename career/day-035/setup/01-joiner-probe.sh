mkdir -p build/csv-probes
java -m jdk.compiler/com.sun.tools.javac.Main -d build/csv-probes packaged/fixtures/csv/JoinerProbe.java
java -cp build/csv-probes JoinerProbe
