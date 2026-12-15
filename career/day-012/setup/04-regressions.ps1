# Windows PowerShell guided replay (not executed); from career/project.
javac -cp packaged/out -d packaged/out (Get-ChildItem packaged/src/test/java -Recurse -Filter *.java).FullName
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.service.RoutingServiceTest
$LASTEXITCODE
