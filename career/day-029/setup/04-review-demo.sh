java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyTimestampReview.java packaged/src/main/java/com/atsj/survey/cli/TimestampReviewDemo.java
java -cp build/packaged/main com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 10 2026-11-01T06:30:00Z America/Chicago
java -cp build/packaged/main com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z UTC
java -cp build/packaged/main com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 21 2026-11-01T06:30:00Z America/Chicago
java -cp build/packaged/main com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/header-only.tsv SUR-1602 SUR-1601 0 2026-11-01T06:30:00Z UTC
