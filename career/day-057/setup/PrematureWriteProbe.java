import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyBatchWritePort;
import com.atsj.survey.service.SurveyBatchWritePort.*;
import java.util.List;

public class PrematureWriteProbe {
    public static void main(String[] args) throws WriteFailure {
        int[] calls = {0};
        SurveyBatchWritePort recorder = changes -> {
            calls[0]++;
            System.out.println("RECORDED_WRITE " + changes.getFirst().survey().getId());
            return new Applied(1, 0, 1);
        };
        for (SurveyRecord raw : List.of(new SurveyRecord("SUR-GOOD", 1, 10L, 0, 0),
                new SurveyRecord("SUR-BAD", 0, 10L, 0, 0))) {
            try {
                recorder.submit(List.of(new Change(Operation.INSERT, AcceptedSurvey.from(raw))));
            } catch (IllegalArgumentException error) {
                System.out.println("INPUT_REJECTED " + error.getMessage());
                break;
            }
        }
        System.out.println("portCalls=" + calls[0]);
        if (calls[0] != 0) throw new AssertionError("WRITE_BEFORE_COMPLETE_VALIDATION");
    }
}
