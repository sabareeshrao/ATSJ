java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/ExactInventoryDemo.java
java -cp build/packaged/main com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/packaged/main com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/large-totals.tsv
