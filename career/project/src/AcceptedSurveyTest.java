public class AcceptedSurveyTest {
    private static void check(String label, boolean ok) {
        if (!ok) throw new AssertionError(label);
        System.out.println("PASS " + label);
    }
    private static void rejects(String expected, SurveyRecord raw) {
        try {
            AcceptedSurvey.from(raw);
            throw new AssertionError("Expected rejection: " + expected);
        } catch (IllegalArgumentException e) {
            check(expected, expected.equals(e.getMessage()));
        }
    }
    public static void main(String[] args) {
        SurveyRecord good = new SurveyRecord("SUR-301", 2, 5L, -90, 180);
        AcceptedSurvey a = AcceptedSurvey.from(good);
        check("all accessor values", a.getId().equals("SUR-301") && a.getCount() == 2
                && a.getBytes() == 5L && a.getLatitude() == -90 && a.getLongitude() == 180);
        check("fractional average", a.averageBytes() == 2.5);
        rejects("MISSING_RECORD", null);
        rejects("INVALID_ID", new SurveyRecord(" ", 2, 5L, 0, 0));
        rejects("INVALID_COUNT", new SurveyRecord("X", 0, 5L, 0, 0));
        rejects("INVALID_BYTES", new SurveyRecord("X", 2, -1L, 0, 0));
        rejects("INVALID_LATITUDE", new SurveyRecord("X", 2, 5L, Double.NaN, 0));
        rejects("INVALID_LONGITUDE", new SurveyRecord("X", 2, 5L, 0, 181));
        SurveyRecord next = new SurveyRecord("SUR-303", 4, 10L, 0, 0);
        AcceptedSurvey[] collected = AcceptedSurveyImport.collect(new SurveyRecord[]{good, null, next});
        check("compact array and order", collected.length == 2 && collected[0].getId().equals("SUR-301")
                && collected[1].getId().equals("SUR-303"));
        check("empty import", AcceptedSurveyImport.collect(new SurveyRecord[0]).length == 0);
        check("all invalid import", AcceptedSurveyImport.collect(new SurveyRecord[]{null}).length == 0);
        boolean rejectedNull = false;
        try { AcceptedSurveyImport.collect(null); }
        catch (IllegalArgumentException e) { rejectedNull = "records must not be null".equals(e.getMessage()); }
        check("null import contract", rejectedNull);
        System.out.println("12 checks passed");
    }
}
