java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ProcessingRequestDraft.java packaged/src/main/java/com/atsj/survey/cli/ProcessingReferenceDemo.java
java -cp build/packaged/main com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042
java -cp build/packaged/main com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-1601 "LOG: PR-20261216-000042 trailing"
java -cp build/packaged/main com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-1601 PR-20230229-000042
java -cp build/packaged/main com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-BAD PR-20261216-000042
