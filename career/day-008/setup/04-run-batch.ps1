# From career/project; out directory available.
javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/BatchSubmissionDemo.java
ls out/BatchSubmissionService.class out/BatchSubmissionDemo.class
java -cp out BatchSubmissionDemo
