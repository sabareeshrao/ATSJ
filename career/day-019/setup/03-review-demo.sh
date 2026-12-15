make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'
java -cp build/packaged/main com.atsj.survey.cli.SurveyReviewDemo packaged/fixtures/manifest/mixed.tsv
