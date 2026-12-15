# Windows PowerShell guided replay (not executed); from career/project.
# Actual Linux compiler module commands and results in VERIFICATION.md.
javac -d out (Get-ChildItem src -Filter *.java).FullName
$LASTEXITCODE
java -cp out AcceptedSurveyTest
$LASTEXITCODE
java -cp out BatchSubmissionTest
$LASTEXITCODE
java -cp out FullSurveyBatchTest
$LASTEXITCODE
java -cp out RoutePolicyTest
$LASTEXITCODE
java -cp out SubmissionTest
$LASTEXITCODE
java -cp out SurveyBatchTest
$LASTEXITCODE
java -cp out SurveyValidationTest
$LASTEXITCODE
java -cp out TypedSubmissionTest
$LASTEXITCODE
