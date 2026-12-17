mkdir -p build/time-probe
java -m jdk.compiler/com.sun.tools.javac.Main -d build/time-probe packaged/fixtures/time/CalendarElapsedProbe.java
java -cp build/time-probe CalendarElapsedProbe
