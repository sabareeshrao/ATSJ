import com.atsj.survey.service.SurveyOutcomeReview;
import com.atsj.survey.service.SurveyReviewOutcome;
import com.atsj.survey.service.SurveyReviewOutcome.Preferred;
import com.atsj.survey.service.SurveyReviewOutcome.Fallback;
import com.atsj.survey.service.SurveyReviewOutcome.NoEligible;
import com.atsj.survey.service.SurveyReviewValue;

public class OutcomeDispatchProbe {
    public static void main(String[] args) {
        SurveyReviewOutcome[] results = {
                new Preferred(new SurveyReviewValue("SUR-1602", 10, 100)),
                new Fallback(new SurveyReviewValue("SUR-1601", 20, 200)),
                new NoEligible("SUR-1602", "SUR-1601")
        };
        for (SurveyReviewOutcome result : results) {
            System.out.println(SurveyOutcomeReview.describe(result));
            if (result instanceof Preferred preferred) {
                System.out.println("Bound preferred ID=" + preferred.value().id());
            }
            System.out.println("Optional present=" + SurveyOutcomeReview.selected(result).isPresent());
        }
    }
}
