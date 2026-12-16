java -m jdk.compiler/com.sun.tools.javac.Main -d build/collector-probe packaged/fixtures/collectors/CollectorCollisionProbe.java
java -cp build/collector-probe CollectorCollisionProbe
