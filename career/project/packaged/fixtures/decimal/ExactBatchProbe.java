import java.math.BigDecimal;
import java.util.List;
import com.atsj.survey.service.SurveyCostRates;
import com.atsj.survey.service.SurveyCostEstimate;
import com.atsj.survey.service.SurveyCostEstimator;
import com.atsj.survey.service.SurveyReviewValue;

public class ExactBatchProbe {
    public static void main(String[] args) {
        SurveyCostRates rates = new SurveyCostRates(new BigDecimal("0.005"), BigDecimal.ZERO);
        SurveyCostEstimate estimate = SurveyCostEstimator.estimate(
                List.of(new SurveyReviewValue("A", 1, 0), new SurveyReviewValue("B", 1, 0)), rates);
        System.out.println("Exact batch = " + estimate.exactTotal().toPlainString());
        System.out.println("Rounded batch USD = " + estimate.roundedUsd().toPlainString());
        if (!estimate.roundedUsd().equals(new BigDecimal("0.01"))) {
            throw new AssertionError("Incorrect batch estimate");
        }
        System.out.println("PASS Round combined estimate once");
    }
}
