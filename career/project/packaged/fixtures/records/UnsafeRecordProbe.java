import java.util.ArrayList;
import java.util.List;

public class UnsafeRecordProbe {
    record UnsafeReport(List<String> ids) {}

    public static void main(String[] args) {
        List<String> input = new ArrayList<>(List.of("SUR-1602"));
        UnsafeReport report = new UnsafeReport(input);
        System.out.println("Before=" + report.ids());
        input.add("SUR-MUTATED");
        System.out.println("After=" + report.ids());
        if (report.ids().size() != 1) {
            throw new AssertionError("Record retained mutable list alias");
        }
    }
}
