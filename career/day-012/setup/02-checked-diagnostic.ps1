# Windows PowerShell guided replay (not executed); from career/project.
javac -sourcepath packaged/src/main/java -d packaged/out packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java
$LASTEXITCODE
javac -cp packaged/out -d packaged/out packaged/fixtures/UncheckedCallerDraft.java
$LASTEXITCODE
