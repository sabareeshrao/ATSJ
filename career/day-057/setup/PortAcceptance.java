import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.*;
import com.atsj.survey.service.SurveyBatchIntake.*;
import com.atsj.survey.service.SurveyBatchWritePort.*;
import java.util.List;

public class PortAcceptance {
    private static Request request(Operation operation, String id, int count) {
        return new Request(operation, new SurveyRecord(id, count, 10L * count, 0, 0));
    }
    public static void main(String[] args) throws WriteFailure {
        BatchSurveyStore store = new BatchSurveyStore();
        SurveyBatchIntake intake = new SurveyBatchIntake(new LocalSurveyBatchAdapter(store));
        Outcome accepted = intake.submit(List.of(request(Operation.INSERT, "SUR-PORT-A", 2),
                request(Operation.INSERT, "SUR-PORT-B", 3)));
        if (!accepted.equals(new Submitted(new Applied(2, 0, 2)))) throw new AssertionError(accepted);
        System.out.println(accepted);
        var before = store.snapshot();
        Outcome invalid = intake.submit(List.of(request(Operation.REPLACE, "SUR-PORT-A", 4),
                request(Operation.INSERT, "SUR-PORT-C", 0)));
        if (!invalid.equals(new Invalid(1, "INVALID_COUNT")) || !store.snapshot().equals(before))
            throw new AssertionError(invalid);
        System.out.println(invalid);
        Outcome conflict = intake.submit(List.of(request(Operation.REPLACE, "SUR-PORT-A", 4),
                request(Operation.INSERT, "SUR-PORT-B", 5)));
        if (!conflict.equals(new Submitted(new Rejected(1, "SUR-PORT-B", Reason.ALREADY_REGISTERED)))
                || !store.snapshot().equals(before)) throw new AssertionError(conflict);
        System.out.println(conflict);
        System.out.print(SurveyInventoryTextReport.render(store.snapshot(), s -> true));
        System.out.println("PACKAGED_PORT_ACCEPTED");
    }
}
