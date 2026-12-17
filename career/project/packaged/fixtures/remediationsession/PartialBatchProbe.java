import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.*;
import com.atsj.survey.service.RemediationReview.*;
import com.atsj.survey.service.RemediationWorkItem;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class PartialBatchProbe {
    private static RemediationWorkItem open(int line) {
        return RemediationWorkItem.open("REVIEW-47", new Item(Category.PATH_REVIEW,
                new Row(line, Status.REJECTED, Code.REQUEST_PATH_POLICY, Optional.empty())));
    }
    public static void main(String[] args) {
        var first = open(2);
        var second = open(3);
        var items = new LinkedHashMap<Key, RemediationWorkItem>();
        items.put(first.key(), first);
        items.put(second.key(), second);
        var at = Instant.parse("2026-12-17T09:00:00Z");
        try {
            items.put(first.key(), items.get(first.key()).apply(new Decision(Action.BEGIN_REVIEW, "qa", "Inspect", at)));
            items.put(second.key(), items.get(second.key()).apply(new Decision(Action.COMPLETE_REVIEW, "qa", "Skip review", at)));
        } catch (IllegalStateException ex) {
            System.out.println("secondRejected=" + ex.getMessage());
        }
        System.out.println("firstState=" + items.get(first.key()).state());
        System.out.println("secondState=" + items.get(second.key()).state());
        if (items.get(first.key()).state() != State.OPEN) {
            System.err.println("DEFECT: first decision escaped from a rejected batch");
            System.exit(1);
        }
    }
}
