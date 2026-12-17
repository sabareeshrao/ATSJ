java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/CostEstimateDemo.java
java -cp build/packaged/main com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125
java -cp build/packaged/main com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0 0
