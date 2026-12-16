import java.util.Optional;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.service.SurveyRegistry;

public final class UnsafeOptionalProbe {
    public static void main(String[] args) {
        SurveyRegistry registry = new SurveyRegistry();
        AcceptedSurvey absent = registry.find("MISSING");
        System.out.println("Legacy lookup=" + absent);
        Optional<AcceptedSurvey> result = Optional.of(absent);
        System.out.println("Present=" + result.isPresent());
    }
}
