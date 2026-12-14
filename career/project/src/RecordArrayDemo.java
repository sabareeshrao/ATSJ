public class RecordArrayDemo {
    public static void main(String[] args) {
        SurveyRecord[] records = new SurveyRecord[3];
        System.out.println("Initial slot: " + records[0]);
        records[0] = new SurveyRecord("SUR-201", 120, 3500000000L, 17.385, 78.4867);
        records[1] = new SurveyRecord("SUR-202", 75, 4200000000L, 91.0, 78.0);
        System.out.println("Length: " + records.length);
        System.out.println("First ID: " + records[0].id);
        System.out.println("Second latitude: " + records[1].latitude);
        System.out.println("Third slot: " + records[2]);
    }
}
