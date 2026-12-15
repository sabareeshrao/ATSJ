# Windows PowerShell guided replay (not executed); from career/project.
# Historical failure: before SurveyRegistry declared implements SurveyStore.
javac -d packaged/out (Get-ChildItem packaged/src/main/java -Recurse -Filter *.java).FullName
$LASTEXITCODE
