import com.atsj.survey.service.SurveyOptionalReview;
import com.atsj.survey.service.SurveyRegistry;

public final class SafeOptionalProbe {
    public static void main(String[] args) {
        SurveyRegistry registry = new SurveyRegistry();
        var result = SurveyOptionalReview.lookup(registry, "MISSING");
        System.out.println("Legacy lookup=" + registry.find("MISSING"));
        System.out.println("Present=" + result.isPresent());
        System.out.println("Display=" + result.map(s -> s.getId()).orElse("<none>"));
        if (!result.isEmpty()) throw new AssertionError("Expected empty lookup");
    }
}
