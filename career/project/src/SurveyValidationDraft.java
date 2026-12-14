public class SurveyValidationDraft {
    public static boolean valid(int count, long bytes, double latitude, double longitude) {
        return count > 0 && bytes >= 0
            && !(latitude < -90 || latitude > 90)
            && !(longitude < -180 || longitude > 180);
    }
    public static void main(String[] args) {
        System.out.println("Normal: " + valid(120, 3500000000L, 17.385, 78.4867));
        System.out.println("NaN: " + valid(120, 3500000000L, Double.NaN, 78.4867));
    }
}
