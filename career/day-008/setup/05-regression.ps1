# From career/project; out directory available.
javac -cp out -d out src/BatchSubmissionTest.java src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java
java -cp out BatchSubmissionTest
java -cp out SubmissionTest
java -cp out AcceptedSurveyTest
java -cp out FullSurveyBatchTest
