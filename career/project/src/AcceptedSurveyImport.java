import java.util.Arrays;

public final class AcceptedSurveyImport {
    public static AcceptedSurvey[] collect(SurveyRecord[] records) {
        if (records == null) throw new IllegalArgumentException("records must not be null");
        AcceptedSurvey[] accepted = new AcceptedSurvey[records.length];
        int size = 0;
        for (SurveyRecord raw : records) {
            if (FullSurveyBatch.status(raw).equals("VALID")) {
                accepted[size] = AcceptedSurvey.from(raw);
                size++;
            }
        }
        return Arrays.copyOf(accepted, size);
    }
}
