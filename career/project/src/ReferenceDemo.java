public class ReferenceDemo {
    static void replace(SurveyRecord record) {
        record = new SurveyRecord("SUR-999", 1, 0L, 0, 0);
        System.out.println("Inside method: " + record.id);
    }
    public static void main(String[] args) {
        SurveyRecord first = new SurveyRecord("SUR-201", 120, 3500000000L, 17.385, 78.4867);
        SurveyRecord alias = first;
        System.out.println("Same reference: " + (first == alias));
        replace(first);
        System.out.println("Caller ID: " + first.id);
    }
}
