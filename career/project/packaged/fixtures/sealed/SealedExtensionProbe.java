import com.atsj.survey.service.SurveyReviewOutcome;
import com.atsj.survey.service.SurveyReviewValue;

public class SealedExtensionProbe {
    sealed interface Route permits ClosedRoute, OpenRoute {}
    static final class ClosedRoute implements Route {}
    static non-sealed class OpenRoute implements Route {}
    static final class LocalRoute extends OpenRoute {}

    public static void main(String[] args) {
        SurveyReviewOutcome outcome = new SurveyReviewOutcome.Preferred(
                new SurveyReviewValue("SUR-1602", 10, 100));
        Route closed = new ClosedRoute();
        Route local = new LocalRoute();
        System.out.println("Permitted outcome=" + outcome.getClass().getSimpleName());
        System.out.println("Final branch=" + closed.getClass().getSimpleName());
        System.out.println("Open branch descendant=" + local.getClass().getSimpleName());
    }
}
