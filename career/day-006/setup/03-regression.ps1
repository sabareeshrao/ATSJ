# From career/project; model and old dependencies are compiled.
javac -cp out -d out src/AcceptedSurveyImport.java src/AcceptedImportDemo.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java
java -cp out AcceptedImportDemo
java -cp out AcceptedSurveyTest
java -cp out FullSurveyBatchTest
