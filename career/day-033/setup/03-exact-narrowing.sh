java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyExactTotals.java packaged/src/main/java/com/atsj/survey/service/SurveyExactInventory.java
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/integer-probes packaged/fixtures/integer/ExactNarrowingProbe.java
java -cp build/packaged/main:build/integer-probes ExactNarrowingProbe
