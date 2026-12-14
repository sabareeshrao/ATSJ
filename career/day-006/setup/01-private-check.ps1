# From career/project; create out first if it does not exist.
javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java
ls out/AcceptedSurvey.class
javac -cp out -d out fixtures/PrivateAccessDraft.java
