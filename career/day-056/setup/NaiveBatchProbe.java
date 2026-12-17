import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyRegistry;
import java.util.List;

public class NaiveBatchProbe {
    private static AcceptedSurvey survey(String id) {
        return AcceptedSurvey.from(new SurveyRecord(id, 1, 10L, 0, 0));
    }

    public static void main(String[] args) {
        SurveyRegistry registry = new SurveyRegistry();
        registry.register(survey("SUR-BASE"));
        var before = registry.snapshot();
        for (var item : List.of(survey("SUR-NEW"), survey("SUR-BASE"))) {
            if (!registry.register(item)) {
                System.out.println("DUPLICATE " + item.getId());
                break;
            }
        }
        System.out.println("before=" + before.stream().map(AcceptedSurvey::getId).toList());
        System.out.println("after=" + registry.snapshot().stream().map(AcceptedSurvey::getId).toList());
        if (!registry.snapshot().equals(before)) {
            throw new AssertionError("BATCH_PREFIX_PUBLISHED");
        }
    }
}
