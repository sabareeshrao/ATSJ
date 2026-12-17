mkdir -p build/snapshot-probes
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/snapshot-probes packaged/fixtures/sessionsnapshot/TrustClaimedStateProbe.java
java -cp build/packaged/main:build/snapshot-probes TrustClaimedStateProbe
