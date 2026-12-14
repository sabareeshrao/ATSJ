public class TypedSubmissionDemo {
    public static void main(String[] args) {
        SurveyRecord a = new SurveyRecord("SUR-601", 4, 9L, 17.385, 78.4867);
        SurveyRecord b = new SurveyRecord("SUR-602", 2, 7L, -90, 180);
        TypedSubmission[] result = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, a, b);
        for (TypedSubmission item : result) {
            System.out.println(item.getSurvey().getId() + " | " + item.getSource().name());
        }
        System.out.println("Default: " + TypedSubmissionService.prepareAll(a)[0].getSource());
        System.out.println("External: " + TypedSubmissionService.prepareExternal("PARTNER", b)[0].getSource());
        try { TypedSubmissionService.prepareExternal("EMAIL", a); }
        catch (IllegalArgumentException e) { System.out.println("Unknown: " + e.getMessage()); }
    }
}
