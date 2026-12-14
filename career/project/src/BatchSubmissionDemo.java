public class BatchSubmissionDemo {
    public static void main(String[] args) {
        SurveyRecord a = new SurveyRecord("SUR-501", 4, 9L, 17.385, 78.4867);
        SurveyRecord b = new SurveyRecord("SUR-502", 2, 7L, -90, 180);
        SurveyRecord[] inputs = {a, b};
        for (SurveySubmission item : BatchSubmissionService.prepareAllFrom("IMPORT", inputs)) {
            System.out.println(item.getSurvey().getId() + " | " + item.getSource());
        }
        System.out.println("Default: " + BatchSubmissionService.prepareAll(a)[0].getSource());
        System.out.println("Empty: " + BatchSubmissionService.prepareAll().length);
        try { BatchSubmissionService.prepareAll((SurveyRecord[]) null); }
        catch (IllegalArgumentException e) { System.out.println("Null array: " + e.getMessage()); }
        try { BatchSubmissionService.prepareAll(a, (SurveyRecord) null); }
        catch (IllegalArgumentException e) { System.out.println("Null element: " + e.getMessage()); }
    }
}
