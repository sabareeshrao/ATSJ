java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyReviewOutcome.java
mkdir -p build/sealed-probe
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/sealed-probe packaged/fixtures/sealed/UnauthorizedReviewOutcome.java
