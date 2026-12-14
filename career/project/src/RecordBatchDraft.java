public class RecordBatchDraft {
    public static void main(String[] args) {
        SurveyRecord[] records = {new SurveyRecord("SUR-201", 120, 3500000000L, 17.385, 78.4867), null};
        for (SurveyRecord record : records) {
            System.out.println(record.id + ": " + SurveyValidator.validate(record.count, record.bytes, record.latitude, record.longitude));
        }
    }
}
