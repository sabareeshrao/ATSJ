public class AcceptedSurveyDemo {
    public static void main(String[] args) {
        AcceptedSurvey survey = AcceptedSurvey.from(new SurveyRecord("SUR-301", 2, 5L, 0, 0));
        System.out.println("ID: " + survey.getId());
        System.out.println("Count: " + survey.getCount());
        System.out.println("Bytes: " + survey.getBytes());
        System.out.println("Coordinates: " + survey.getLatitude() + ", " + survey.getLongitude());
        System.out.println("Average: " + survey.averageBytes());
    }
}
