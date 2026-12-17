import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.BatchSurveyStore;
import com.atsj.survey.service.BatchSurveyStore.Change;
import com.atsj.survey.service.BatchSurveyStore.Operation;
import java.util.List;

public final class StaleIntentProbe {
    private static AcceptedSurvey survey(int count) {
        return AcceptedSurvey.from(new SurveyRecord("PAIR", count, count * 10L, 0, 0));
    }
    public static void main(String[] args) {
        BatchSurveyStore store = new BatchSurveyStore();
        store.register(survey(1));
        int firstRead = store.snapshot().getFirst().getCount();
        int secondRead = store.snapshot().getFirst().getCount();
        System.out.println("Caller A reads " + firstRead + "; caller B reads " + secondRead);
        var a = store.apply(List.of(new Change(Operation.REPLACE, survey(firstRead + 1))));
        var b = store.apply(List.of(new Change(Operation.REPLACE, survey(secondRead + 1))));
        System.out.println("A unconditional result: " + a);
        System.out.println("B unconditional result: " + b);
        int actual = store.find("PAIR").getCount();
        System.out.println("Final count=" + actual + "; intended count=3");
        if (actual != 3) throw new AssertionError("STALE_INTENTION_ACCEPTED: both commands accepted from count 1");
    }
}
