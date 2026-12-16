java -m jdk.compiler/com.sun.tools.javac.Main -d build/optional-probe packaged/fixtures/optional/FallbackEvaluationProbe.java
java -cp build/optional-probe FallbackEvaluationProbe
