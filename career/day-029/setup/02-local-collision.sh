java -m jdk.compiler/com.sun.tools.javac.Main -d build/time-probe packaged/fixtures/time/AmbiguousLocalTimestamp.java
java -cp build/time-probe AmbiguousLocalTimestamp
