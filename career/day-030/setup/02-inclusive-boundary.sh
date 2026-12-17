java -m jdk.compiler/com.sun.tools.javac.Main -d build/time-probe packaged/fixtures/time/InclusiveWindowBoundary.java
java -cp build/time-probe InclusiveWindowBoundary
