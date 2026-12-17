import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.BatchSurveyStore;
import com.atsj.survey.service.BatchSurveyStore.*;
import com.atsj.survey.service.SurveyInventoryTextReport;
import com.atsj.survey.service.SurveyStore;
import java.util.List;

public class BatchRegistryAcceptance {
    private static AcceptedSurvey survey(String id, int count) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, count * 10L, 0, 0));
    }
    public static void main(String[] args) {
        BatchSurveyStore batch = new BatchSurveyStore();
        SurveyStore store = batch;
        store.register(survey("SUR-101", 2));
        store.register(survey("SUR-100", 4));
        var after = batch.apply(List.of(new Change(Operation.REPLACE, survey("SUR-101", 3)),
                new Change(Operation.INSERT, survey("SUR-102", 5))));
        if (!after.equals(new Applied(1, 1, 3))) throw new AssertionError(after);
        System.out.println(after);
        var snapshot = store.snapshot();
        var rejected = batch.apply(List.of(new Change(Operation.REPLACE, survey("SUR-100", 7)),
                new Change(Operation.INSERT, survey("SUR-101", 8))));
        if (!rejected.equals(new Rejected(1, "SUR-101", Reason.ALREADY_REGISTERED))
                || !store.snapshot().equals(snapshot)) throw new AssertionError(rejected);
        System.out.println(rejected);
        System.out.print(SurveyInventoryTextReport.render(store.snapshot(), s -> true));
        System.out.println("PACKAGED_REGISTRY_ACCEPTED");
    }
}
