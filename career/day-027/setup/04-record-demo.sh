java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyRecordReview.java packaged/src/main/java/com/atsj/survey/cli/RecordReviewDemo.java
java -cp build/packaged/main com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 10
java -cp build/packaged/main com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15
java -cp build/packaged/main com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 21
java -cp build/packaged/main com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/header-only.tsv SUR-1602 SUR-1601 0
