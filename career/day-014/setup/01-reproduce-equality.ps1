# Windows PowerShell guided replay (not executed); from career/project.
# Run before Day 014 equals/hashCode changes; current source has the correction.
javac -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/EqualityDemo.java
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.cli.EqualityDemo
$LASTEXITCODE
