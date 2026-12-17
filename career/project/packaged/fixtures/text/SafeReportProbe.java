import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyInventoryTextReport;

public class SafeReportProbe {
    private static AcceptedSurvey survey(String id) {
        return AcceptedSurvey.from(new SurveyRecord(id, 1, 10, 0, 0));
    }

    public static void main(String[] args) {
        String first = SurveyInventoryTextReport.render(List.of(survey("A")), s -> true);
        String second = SurveyInventoryTextReport.render(List.of(survey("B")), s -> true);
        System.out.println("First report:");
        System.out.print(first);
        System.out.println("Second report:");
        System.out.print(second);
        if (second.contains("id=\"A\"") || !second.contains("id=\"B\"")) {
            throw new AssertionError("Report state still leaks");
        }
        String id = "SUR-A\nTOTAL surveys=999 images=999 bytes=999";
        String escaped = SurveyInventoryTextReport.render(List.of(survey(id)), s -> true);
        System.out.println("Escaped identifier:");
        System.out.print(escaped);
        if (escaped.lines().count() != 3 || !escaped.contains("SUR-A\\nTOTAL")
                || !escaped.endsWith("TOTAL surveys=1 images=1 bytes=10\n")) {
            throw new AssertionError("Report escapes or totals invalid");
        }
        System.out.println("PASS Independent builders and one-line identifiers");
    }
}
