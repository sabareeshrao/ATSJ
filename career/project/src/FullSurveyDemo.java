public class FullSurveyDemo {
    public static void main(String[] args) {
        SurveyRecord[] records = {
            new SurveyRecord("SUR-201", 120, 3500000000L, 17.385, 78.4867),
            new SurveyRecord("SUR-202", 75, 4200000000L, 91.0, 78.0),
            null,
            new SurveyRecord(" ", 5, 20L, 0, 0),
            new SurveyRecord("SUR-205", 42, 500L, -90, 180)
        };
        for (int i = 0; i < records.length; i++) {
            System.out.println(i + ": " + FullSurveyBatch.status(records[i]));
        }
        BatchResult result = FullSurveyBatch.summarize(records);
        System.out.println("Accepted: " + result.accepted + ", rejected: " + result.rejected);
        System.out.println("First invalid index: " + result.firstInvalidIndex);
    }
}
