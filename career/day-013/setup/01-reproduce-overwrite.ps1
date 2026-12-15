# Windows PowerShell guided replay (not executed); from career/project.
javac -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/OverwriteRegistryDraft.java
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.cli.OverwriteRegistryDraft
$LASTEXITCODE
