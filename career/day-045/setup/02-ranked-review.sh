java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/RemediationReview.java packaged/src/main/java/com/atsj/survey/cli/RemediationReviewDemo.java
java -cp build/packaged/main com.atsj.survey.cli.RemediationReviewDemo build/remediation/root build/remediation/mixed.tsv 3 > build/remediation/top3.txt
cat build/remediation/top3.txt
python3 ../day-045/setup/verify-remediation.py build/remediation/mixed.csv build/remediation/top3.txt 3
