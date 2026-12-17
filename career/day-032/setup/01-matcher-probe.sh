mkdir -p build/regex-probes
java -m jdk.compiler/com.sun.tools.javac.Main -d build/regex-probes packaged/fixtures/regex/MatcherBasicsProbe.java
java -cp build/regex-probes MatcherBasicsProbe
