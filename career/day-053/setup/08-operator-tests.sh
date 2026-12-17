java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/RemediationOperatorWorkflowTest.java
java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.RemediationOperatorWorkflowTest
