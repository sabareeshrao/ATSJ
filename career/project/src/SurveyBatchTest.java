public class SurveyBatchTest {
    private static void check(String label, int expected, int actual) {
        if (expected != actual) throw new AssertionError(label + ": " + actual);
        System.out.println("PASS " + label);
    }
    public static void main(String[] args) {
        int[] mixed = SurveyBatch.summarize(new int[]{120, 0, 75, -1, 42});
        check("mixed accepted", 3, mixed[0]);
        check("mixed rejected", 2, mixed[1]);
        int[] empty = SurveyBatch.summarize(new int[]{});
        check("empty accepted", 0, empty[0]);
        check("empty rejected", 0, empty[1]);
        int[] invalid = SurveyBatch.summarize(new int[]{0, -1});
        check("all invalid accepted", 0, invalid[0]);
        check("all invalid rejected", 2, invalid[1]);
        check("first invalid", 1, SurveyBatch.firstInvalid(new int[]{3, 0, -1}));
        check("all valid", -1, SurveyBatch.firstInvalid(new int[]{1, 2}));
        check("empty search", -1, SurveyBatch.firstInvalid(new int[]{}));
        System.out.println("9 checks passed");
    }
}
