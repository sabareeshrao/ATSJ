# Windows PowerShell guided replay (not executed); from career/project.
javac -d packaged/out (Get-ChildItem packaged/src/main/java -Recurse -Filter *.java).FullName
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.cli.EqualityDemo
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.cli.UpdateDemo
$LASTEXITCODE
