# Windows PowerShell guided replay (not executed); from career/project.
# Actual Linux compiler module commands and results in VERIFICATION.md.
javac -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.cli.PackageDemo
$LASTEXITCODE
