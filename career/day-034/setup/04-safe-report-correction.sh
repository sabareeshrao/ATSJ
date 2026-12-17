java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyInventoryTextReport.java
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/text-probes packaged/fixtures/text/SafeReportProbe.java
java -cp build/packaged/main:build/text-probes SafeReportProbe
