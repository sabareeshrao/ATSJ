java -m jdk.compiler/com.sun.tools.javac.Main -d build/regex-probes packaged/fixtures/regex/SubstringValidationProbe.java
java -cp build/regex-probes SubstringValidationProbe
