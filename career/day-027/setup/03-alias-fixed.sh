java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyReviewReport.java
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/record-probe packaged/fixtures/records/SafeRecordProbe.java
java -cp build/packaged/main:build/record-probe SafeRecordProbe
