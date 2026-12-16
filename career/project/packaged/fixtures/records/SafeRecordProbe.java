import java.util.ArrayList;
import java.util.List;
import com.atsj.survey.service.SurveyReviewReport;
import com.atsj.survey.service.SurveyReviewValue;

public class SafeRecordProbe {
    public static void main(String[] args) {
        List<SurveyReviewValue> input = new ArrayList<>(
                List.of(new SurveyReviewValue("SUR-1602", 10, 100)));
        SurveyReviewReport report = new SurveyReviewReport(input);
        System.out.println("Before=" + report.ids());
        input.add(new SurveyReviewValue("SUR-MUTATED", 1, 10));
        System.out.println("After=" + report.ids());
        if (report.size() != 1) throw new AssertionError("Record changed after input mutation");
        try {
            report.matches().clear();
            throw new AssertionError("Accessor allowed mutation");
        } catch (UnsupportedOperationException expected) {
            System.out.println("Accessor mutation rejected=" + expected.getClass().getSimpleName());
        }
    }
}
