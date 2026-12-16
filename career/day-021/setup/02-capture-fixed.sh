# After correcting CaptureProbe to capture selectedMinimum; repeat compiler command.
java -m jdk.compiler/com.sun.tools.javac.Main -d build/filter-probe packaged/fixtures/functional/CaptureProbe.java
java -cp build/filter-probe CaptureProbe
