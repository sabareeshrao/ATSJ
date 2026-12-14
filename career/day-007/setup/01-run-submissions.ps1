# From career/project; out directory available.
javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/SubmissionDemo.java
ls out/SubmissionService.class out/SurveySubmission.class
java -cp out SubmissionDemo
