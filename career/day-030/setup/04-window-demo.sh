java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyReviewWindow.java packaged/src/main/java/com/atsj/survey/cli/TimeWindowReviewDemo.java
java -cp build/packaged/main com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-03-08 America/Chicago
java -cp build/packaged/main com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago
java -cp build/packaged/main com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 UTC
java -cp build/packaged/main com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2011-12-30 Pacific/Apia
