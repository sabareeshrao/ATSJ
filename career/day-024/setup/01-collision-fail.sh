mkdir -p build/collector-probe
java -m jdk.compiler/com.sun.tools.javac.Main -d build/collector-probe packaged/fixtures/collectors/CollectorCollisionBrokenProbe.java
java -cp build/collector-probe CollectorCollisionBrokenProbe
