public class SubmissionDemo {
    public static void main(String[] args) {
        SurveyRecord raw = new SurveyRecord("SUR-401", 4, 9L, 17.385, 78.4867);
        SurveySubmission manual = SubmissionService.prepare(raw);
        SurveySubmission imported = SubmissionService.prepare(raw, "IMPORT");
        System.out.println(manual.getSurvey().getId() + " | " + manual.getSource());
        System.out.println(imported.getSurvey().getId() + " | " + imported.getSource());
        System.out.println("Average: " + imported.getSurvey().averageBytes());
        System.out.println("Latitude: " + imported.getSurvey().getLatitude());
    }
}
