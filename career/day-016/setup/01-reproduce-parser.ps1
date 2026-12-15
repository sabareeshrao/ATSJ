# Windows PowerShell guided replay (not executed); from career/project.
# Historical failure: before adding -1 to split.
javac -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java
$LASTEXITCODE
java -cp packaged/out com.atsj.survey.service.ManifestParserProbe
$LASTEXITCODE
