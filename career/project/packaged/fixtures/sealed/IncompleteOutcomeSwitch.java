import com.atsj.survey.service.SurveyReviewOutcome;
import com.atsj.survey.service.SurveyReviewOutcome.Preferred;
import com.atsj.survey.service.SurveyReviewOutcome.Fallback;

public class IncompleteOutcomeSwitch {
    static String label(SurveyReviewOutcome outcome) {
        return switch (outcome) {
            case Preferred preferred -> "PREFERRED";
            case Fallback fallback -> "FALLBACK";
        };
    }
}
