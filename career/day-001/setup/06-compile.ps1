# From career/project
javac -d out src/SurveyDiagnostic.java
Get-ChildItem out
javap -classpath out -c SurveyDiagnostic
