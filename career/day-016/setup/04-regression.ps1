# Windows PowerShell guided replay (not executed); from career/project.
foreach ($test in @("SurveyInterfaceTest", "SurveyUpdateEqualityTest", "SurveyRegistryTest", "RoutingServiceTest", "ExternalIntakeServiceTest")) {
    java -cp packaged/out "com.atsj.survey.service.$test"
    $LASTEXITCODE
}
javac -d out (Get-ChildItem src -Filter *.java).FullName
$LASTEXITCODE
foreach ($test in @("AcceptedSurveyTest", "BatchSubmissionTest", "FullSurveyBatchTest", "RoutePolicyTest", "SubmissionTest", "SurveyBatchTest", "SurveyValidationTest", "TypedSubmissionTest")) {
    java -cp out $test
    $LASTEXITCODE
}
