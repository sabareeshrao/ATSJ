public class BatchSubmissionTest {
    private static void check(String label, boolean ok) {
        if (!ok) throw new AssertionError(label);
        System.out.println("PASS " + label);
    }
    private static void rejects(String expected, String source, SurveyRecord... records) {
        try {
            BatchSubmissionService.prepareAllFrom(source, records);
            throw new AssertionError("Expected rejection: " + expected);
        } catch (IllegalArgumentException e) {
            check(expected, expected.equals(e.getMessage()));
        }
    }
    public static void main(String[] args) {
        SurveyRecord a = new SurveyRecord("SUR-501", 4, 9L, 17.385, 78.4867);
        SurveyRecord b = new SurveyRecord("SUR-502", 2, 7L, -90, 180);
        SurveyRecord[] inputs = {a, b};
        SurveySubmission[] result = BatchSubmissionService.prepareAllFrom("IMPORT", inputs);
        check("zero arguments", BatchSubmissionService.prepareAll().length == 0);
        check("one argument default", BatchSubmissionService.prepareAll(a)[0].getSource().equals("MANUAL"));
        check("multiple arguments", BatchSubmissionService.prepareAll(a, b).length == 2);
        check("array order", result.length == 2 && result[0].getSurvey().getId().equals("SUR-501")
                && result[1].getSurvey().getId().equals("SUR-502"));
        check("explicit source", result[0].getSource().equals("IMPORT") && result[1].getSource().equals("IMPORT"));
        check("input unchanged", inputs[0] == a && inputs[1] == b);
        check("coordinate preserved", result[0].getSurvey().getLatitude() == 17.385);
        rejects("INVALID_SOURCE", " ");
        rejects("INVALID_SOURCE", null, a);
        rejects("MISSING_ARRAY", "IMPORT", (SurveyRecord[]) null);
        rejects("MISSING_RECORD", "IMPORT", a, (SurveyRecord) null);
        rejects("INVALID_LATITUDE", "IMPORT", a, new SurveyRecord("X", 1, 0L, 91, 0));
        System.out.println("12 checks passed");
    }
}
