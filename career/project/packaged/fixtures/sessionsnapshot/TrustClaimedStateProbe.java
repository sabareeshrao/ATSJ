import java.time.Instant;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.*;
import com.atsj.survey.service.RemediationReview.*;
import com.atsj.survey.service.RemediationWorkItem;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class TrustClaimedStateProbe {
    public static void main(String[] args) {
        var issue = new Item(Category.PATH_REVIEW,
                new Row(2,Status.REJECTED,Code.REQUEST_PATH_POLICY,Optional.empty()));
        var item = RemediationWorkItem.open("REVIEW-50",issue);
        var decisions = List.of(new Decision(Action.BEGIN_REVIEW,"qa","Inspect",
                Instant.parse("2026-12-17T09:00:00Z")));
        State storedState = State.REVIEWED;
        int storedRevision = 1;
        boolean naiveAccepted = storedRevision == decisions.size();
        for (var decision : decisions) item = item.apply(decision);
        System.out.println("storedState=" + storedState + " revision=" + storedRevision);
        System.out.println("naiveAccepted=" + naiveAccepted);
        System.out.println("derivedState=" + item.state() + " revision=" + item.history().size());
        if (naiveAccepted && item.state() != storedState) {
            System.err.println("DEFECT: trusting claimed state bypasses lifecycle restoration");
            System.exit(1);
        }
    }
}
