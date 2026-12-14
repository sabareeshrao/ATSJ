public class AcceptedImportDemo {
    public static void main(String[] args) {
        SurveyRecord[] records = {
            new SurveyRecord("SUR-301", 2, 5L, 0, 0),
            null,
            new SurveyRecord("SUR-302", 3, 9L, 91, 0),
            new SurveyRecord("SUR-303", 4, 10L, -90, 180)
        };
        AcceptedSurvey[] accepted = AcceptedSurveyImport.collect(records);
        System.out.println("Accepted array length: " + accepted.length);
        for (AcceptedSurvey survey : accepted) {
            System.out.println(survey.getId() + " | average bytes: " + survey.averageBytes());
        }
        try {
            AcceptedSurvey.from(records[2]);
        } catch (IllegalArgumentException e) {
            System.out.println("Direct construction rejected: " + e.getMessage());
        }
    }
}
