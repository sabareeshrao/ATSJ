# Isolated historical probe; initial source captures reassigned threshold. Last command fails.
mkdir -p build/filter-probe
java -m jdk.compiler/com.sun.tools.javac.Main -d build/filter-probe packaged/fixtures/functional/CaptureProbe.java
