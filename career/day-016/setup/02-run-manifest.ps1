# Windows PowerShell guided replay (not executed); from career/project.
javac -d packaged/out (Get-ChildItem packaged/src/main/java -Recurse -Filter *.java).FullName
$LASTEXITCODE
javac -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.service.ManifestParserProbe
$LASTEXITCODE
foreach ($file in @("mixed", "header-only", "wrong-header", "missing")) {
    java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo "packaged/fixtures/manifest/$file.tsv"
    $LASTEXITCODE
}
java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo
$LASTEXITCODE
