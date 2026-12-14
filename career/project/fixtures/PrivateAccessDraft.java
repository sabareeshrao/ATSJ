public class PrivateAccessDraft {
    public static void main(String[] args) {
        AcceptedSurvey survey = AcceptedSurvey.from(new SurveyRecord("SUR-301", 2, 5L, 0, 0));
        System.out.println(survey.id);
    }
}
