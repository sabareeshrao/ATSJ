public class SubmissionTest {
    private static void check(String label, boolean ok) {
        if (!ok) throw new AssertionError(label);
        System.out.println("PASS " + label);
    }
    private static void checkRejection(String expected, SurveyRecord raw, String source) {
        try {
            SubmissionService.prepare(raw, source);
            throw new AssertionError("Expected rejection: " + expected);
        } catch (IllegalArgumentException e) {
            check(expected, expected.equals(e.getMessage()));
        }
    }
    public static void main(String[] args) {
        SurveyRecord raw = new SurveyRecord("SUR-401", 4, 9L, 17.385, 78.4867);
        AcceptedSurvey survey = AcceptedSurvey.from(raw);
        check("constructor default", new SurveySubmission(survey).getSource().equals("MANUAL"));
        check("constructor explicit", new SurveySubmission(survey, "IMPORT").getSource().equals("IMPORT"));
        SurveySubmission implicit = SubmissionService.prepare(raw);
        SurveySubmission explicit = SubmissionService.prepare(raw, "MANUAL");
        check("overload defaults agree", implicit.getSource().equals(explicit.getSource()));
        check("explicit source preserved", SubmissionService.prepare(raw, "IMPORT").getSource().equals("IMPORT"));
        check("coordinate preserved", implicit.getSurvey().getLatitude() == 17.385);
        check("fractional average", implicit.getSurvey().averageBytes() == 2.25);
        checkRejection("INVALID_SOURCE", raw, " ");
        checkRejection("INVALID_SOURCE", raw, null);
        boolean missing = false;
        try { new SurveySubmission(null); }
        catch (IllegalArgumentException e) { missing = "MISSING_ACCEPTED_SURVEY".equals(e.getMessage()); }
        check("missing accepted survey", missing);
        checkRejection("INVALID_LATITUDE", new SurveyRecord("X", 1, 0L, 91, 0), "MANUAL");
        System.out.println("10 checks passed");
    }
}
