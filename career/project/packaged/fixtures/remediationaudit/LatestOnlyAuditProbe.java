import java.time.Instant;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.*;
import com.atsj.survey.service.RemediationReview;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.RemediationSession;
import com.atsj.survey.service.RemediationSession.*;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class LatestOnlyAuditProbe {
    public static void main(String[] args) {
        var report = new ManifestValidationReport(List.of(
                new Row(2, Status.REJECTED, Code.REQUEST_PATH_POLICY, Optional.empty())));
        var session = RemediationSession.open("REVIEW-48", RemediationReview.from(report, 1));
        var key = session.items().getFirst().key();
        var at = Instant.parse("2026-12-17T10:00:00Z");
        session = ((Applied) session.applyBatch(List.of(new Command(key, 0,
                new Decision(Action.BEGIN_REVIEW, "qa", "Inspect", at))))).session();
        session = ((Applied) session.applyBatch(List.of(new Command(key, 1,
                new Decision(Action.COMPLETE_REVIEW, "qa", "Finish review", at.plusSeconds(1)))))).session();
        long historyCount = session.items().stream().mapToLong(x -> x.history().size()).sum();
        var latestOnly = session.items().stream().filter(x -> !x.history().isEmpty())
                .map(x -> x.history().getLast()).toList();
        System.out.println("acceptedDecisions=" + historyCount);
        System.out.println("exportedRows=" + latestOnly.size());
        System.out.println("latestAction=" + latestOnly.getFirst().decision().action());
        if (latestOnly.size() != historyCount) {
            System.err.println("DEFECT: latest-only audit discarded an accepted transition");
            System.exit(1);
        }
    }
}
