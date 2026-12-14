# From career/project; out directory available.
javac -cp out -d out src/TypedSubmissionTest.java src/BatchSubmissionTest.java src/SubmissionTest.java src/AcceptedSurveyImport.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java
java -cp out TypedSubmissionTest
java -cp out BatchSubmissionTest
java -cp out SubmissionTest
java -cp out AcceptedSurveyTest
java -cp out FullSurveyBatchTest
