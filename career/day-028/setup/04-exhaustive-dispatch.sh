java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyOutcomeReview.java
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/sealed-probe packaged/fixtures/sealed/OutcomeDispatchProbe.java
java -cp build/packaged/main:build/sealed-probe OutcomeDispatchProbe
