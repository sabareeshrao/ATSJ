mkdir -p build/audit-probes
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/audit-probes packaged/fixtures/remediationaudit/LatestOnlyAuditProbe.java
java -cp build/packaged/main:build/audit-probes LatestOnlyAuditProbe
