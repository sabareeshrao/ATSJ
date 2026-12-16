import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyImageBand;

public final class FirstCandidateBrokenProbe {
    public static void main(String[] args) {
        AcceptedSurvey lower = AcceptedSurvey.from(new SurveyRecord("LOW", 2, 20, 0, 0));
        AcceptedSurvey higher = AcceptedSurvey.from(new SurveyRecord("HIGH", 8, 80, 0, 0));
        Map<SurveyImageBand, AcceptedSurvey> selected = List.of(lower, higher).stream()
                .collect(Collectors.toMap(SurveyImageBand::classify, Function.identity(),
                        (first, next) -> first, () -> new EnumMap<>(SurveyImageBand.class)));
        System.out.println("SMALL representative=" + selected.get(SurveyImageBand.SMALL).getId());
        if (!selected.get(SurveyImageBand.SMALL).getId().equals("HIGH")) {
            throw new AssertionError("Expected HIGH: highest image count must win");
        }
    }
}
