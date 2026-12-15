# Windows PowerShell guided replay (not executed); from career/project.
# Actual Linux compiler module commands and results in VERIFICATION.md.
javac -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.service.RoutingServiceTest
$LASTEXITCODE
