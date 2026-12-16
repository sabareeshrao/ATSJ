make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'
mkdir -p build/map-probe
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/map-probe packaged/fixtures/map-projections/RepresentativeProbe.java
java -cp build/packaged/main:build/map-probe RepresentativeProbe
