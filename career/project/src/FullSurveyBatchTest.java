public class FullSurveyBatchTest {
    private static void check(String label, boolean ok) {
        if (!ok) throw new AssertionError(label);
        System.out.println("PASS " + label);
    }
    public static void main(String[] args) {
        SurveyRecord good = new SurveyRecord("SUR-201", 120, 3500000000L, 17.385, 78.4867);
        SurveyRecord bad = new SurveyRecord("SUR-202", 75, 4200000000L, 91, 78);
        check("valid record", FullSurveyBatch.status(good).equals("VALID"));
        check("invalid latitude", FullSurveyBatch.status(bad).equals("INVALID_LATITUDE"));
        check("missing record", FullSurveyBatch.status(null).equals("MISSING_RECORD"));
        check("blank ID", FullSurveyBatch.status(new SurveyRecord(" ", 1, 0L, 0, 0)).equals("INVALID_ID"));
        check("null ID", FullSurveyBatch.status(new SurveyRecord(null, 1, 0L, 0, 0)).equals("INVALID_ID"));
        BatchResult mixed = FullSurveyBatch.summarize(new SurveyRecord[]{good, bad, null, good});
        check("mixed totals", mixed.accepted == 2 && mixed.rejected == 2);
        check("first invalid index", mixed.firstInvalidIndex == 1);
        BatchResult empty = FullSurveyBatch.summarize(new SurveyRecord[0]);
        check("empty batch", empty.accepted == 0 && empty.rejected == 0 && empty.firstInvalidIndex == -1);
        check("all valid", FullSurveyBatch.summarize(new SurveyRecord[]{good}).firstInvalidIndex == -1);
        boolean rejectedNull = false;
        try {
            FullSurveyBatch.summarize(null);
        } catch (IllegalArgumentException e) {
            rejectedNull = e.getMessage().equals("records must not be null");
        }
        check("null array contract", rejectedNull);
        System.out.println("10 checks passed");
    }
}
