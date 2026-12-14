public class TypedSubmissionTest {
    private static void check(String label, boolean ok) {
        if (!ok) throw new AssertionError(label);
        System.out.println("PASS " + label);
    }
    private static void rejects(String expected, String source, SurveyRecord... records) {
        try {
            TypedSubmissionService.prepareExternal(source, records);
            throw new AssertionError("Expected rejection: " + expected);
        } catch (IllegalArgumentException e) {
            check(expected, expected.equals(e.getMessage()));
        }
    }
    public static void main(String[] args) {
        SurveyRecord a = new SurveyRecord("SUR-601", 4, 9L, 17.385, 78.4867);
        SurveyRecord b = new SurveyRecord("SUR-602", 2, 7L, -90, 180);
        check("three categories", SourceCategory.values().length == 3);
        check("enum identity", SourceCategory.fromExternal("IMPORT") == SourceCategory.IMPORT);
        check("display label", SourceCategory.IMPORT.getLabel().equals("File import"));
        check("default", TypedSubmissionService.prepareAll(a)[0].getSource() == SourceCategory.MANUAL);
        TypedSubmission[] result = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, a, b);
        check("order and typed source", result.length == 2 && result[0].getSurvey().getId().equals("SUR-601")
                && result[1].getSurvey().getId().equals("SUR-602") && result[0].getSource() == SourceCategory.IMPORT
                && result[1].getSource() == SourceCategory.IMPORT);
        check("metadata preserved", result[0].getSurvey().getLatitude() == 17.385 && result[0].getSurvey().averageBytes() == 2.25);
        check("external partner", TypedSubmissionService.prepareExternal("PARTNER", b)[0].getSource() == SourceCategory.PARTNER);
        check("empty batch", TypedSubmissionService.prepareAll().length == 0);
        rejects("UNKNOWN_SOURCE", "EMAIL", a);
        rejects("UNKNOWN_SOURCE", "import");
        rejects("INVALID_SOURCE", " ");
        rejects("INVALID_SOURCE", null);
        rejects("MISSING_ARRAY", "IMPORT", (SurveyRecord[]) null);
        rejects("MISSING_RECORD", "IMPORT", a, (SurveyRecord) null);
        rejects("INVALID_LATITUDE", "IMPORT", new SurveyRecord("X", 1, 0L, 91, 0));
        boolean missing = false;
        try { TypedSubmissionService.prepareAllFrom(null); }
        catch (IllegalArgumentException e) { missing = "INVALID_SOURCE".equals(e.getMessage()); }
        check("typed null source", missing);
        check("legacy contract unchanged", BatchSubmissionService.prepareAllFrom("EMAIL", a)[0].getSource().equals("EMAIL"));
        System.out.println("17 checks passed");
    }
}
