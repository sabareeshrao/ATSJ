public class SurveyBatch {
    public static int[] summarize(int[] counts) {
        int accepted = 0, rejected = 0;
        for (int count : counts) {
            String status = SurveyValidator.validate(count, 0L, 0.0, 0.0);
            if (!status.equals("VALID")) {
                rejected++;
                continue;
            }
            accepted++;
        }
        return new int[]{accepted, rejected};
    }
    public static int firstInvalid(int[] counts) {
        for (int i = 0; i < counts.length; i++) {
            if (counts[i] <= 0) return i;
        }
        return -1;
    }
    public static void main(String[] args) {
        int[] counts = {120, 0, 75, -1, 42};
        int[] result = summarize(counts);
        System.out.println("Accepted: " + result[0] + ", rejected: " + result[1]);
        System.out.println("First invalid index: " + firstInvalid(counts));
    }
}
