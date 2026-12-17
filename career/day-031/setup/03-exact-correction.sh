java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyCostRates.java packaged/src/main/java/com/atsj/survey/service/SurveyCostEstimate.java packaged/src/main/java/com/atsj/survey/service/SurveyCostEstimator.java
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/decimal-probes packaged/fixtures/decimal/ExactBatchProbe.java
java -cp build/packaged/main:build/decimal-probes ExactBatchProbe
