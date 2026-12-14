public final class SubmissionService {
    public static SurveySubmission prepare(SurveyRecord raw) {
        return new SurveySubmission(AcceptedSurvey.from(raw));
    }
    public static SurveySubmission prepare(SurveyRecord raw, String source) {
        return new SurveySubmission(AcceptedSurvey.from(raw), source);
    }
}
