# Windows PowerShell guided replay (not executed); from career/project.
java -cp packaged/out com.atsj.survey.service.RoutingServiceTest
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest
$LASTEXITCODE
javac -d out (Get-ChildItem src -Filter *.java).FullName
$LASTEXITCODE
foreach ($test in @("AcceptedSurveyTest", "BatchSubmissionTest", "FullSurveyBatchTest", "RoutePolicyTest", "SubmissionTest", "SurveyBatchTest", "SurveyValidationTest", "TypedSubmissionTest")) {
    java -cp out $test
    $LASTEXITCODE
}
