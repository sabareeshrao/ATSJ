public class SurveyDetails {
    public static void main(String[] args) {
        final String surveyId = "SUR-101";
        int imageCount = 120;
        long totalBytes = 3_500_000_000L;
        double latitude = 17.3850;
        double longitude = 78.4867;
        boolean reviewed = false;
        char zone = 'A';
        double averageBytes = (double) totalBytes / imageCount;
        System.out.println(surveyId + " | " + zone + " | " + reviewed);
        System.out.println("Images: " + imageCount + ", bytes: " + totalBytes);
        System.out.println("Location: " + latitude + ", " + longitude);
        System.out.printf(java.util.Locale.ROOT, "Average: %.2f bytes%n", averageBytes);
    }
}
