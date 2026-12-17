java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ProcessingReference.java
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/regex-probes packaged/fixtures/regex/FullReferenceValidationProbe.java
java -cp build/packaged/main:build/regex-probes FullReferenceValidationProbe
