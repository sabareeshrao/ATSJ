java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ManifestValidationReport.java packaged/src/main/java/com/atsj/survey/service/ManifestValidationCsv.java packaged/src/main/java/com/atsj/survey/cli/ManifestValidationReportDemo.java
java -cp build/packaged/main com.atsj.survey.cli.ManifestValidationReportDemo build/validation-report/root build/validation-report/mixed.tsv build/validation-report/mixed.csv > build/validation-report/mixed.txt
cat build/validation-report/mixed.txt
cat build/validation-report/mixed.csv
python3 ../day-044/setup/verify-report.py mixed build/validation-report/mixed.csv build/validation-report/mixed.txt
