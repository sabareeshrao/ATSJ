import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyImageBand;
import com.atsj.survey.service.SurveyMapReview;

public final class RepresentativeProbe {
    public static void main(String[] args) {
        AcceptedSurvey lower = AcceptedSurvey.from(new SurveyRecord("LOW", 2, 20, 0, 0));
        AcceptedSurvey higher = AcceptedSurvey.from(new SurveyRecord("HIGH", 8, 80, 0, 0));
        AcceptedSurvey tied = AcceptedSurvey.from(new SurveyRecord("TIED", 8, 80, 0, 0));
        var result = SurveyMapReview.representativeByBand(List.of(lower, higher, tied));
        System.out.println("SMALL representative=" + result.get(SurveyImageBand.SMALL).getId());
        if (result.get(SurveyImageBand.SMALL) != higher) {
            throw new AssertionError("Highest count and first tie must win");
        }
        System.out.println("Highest count and first tie verified=true");
    }
}
