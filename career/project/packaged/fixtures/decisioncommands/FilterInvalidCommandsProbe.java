import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.*;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.RemediationReview;
import com.atsj.survey.service.RemediationSession;
import com.atsj.survey.service.RemediationSession.*;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class FilterInvalidCommandsProbe {
    public static void main(String[] args) throws Exception {
        var report = new ManifestValidationReport(List.of(
                new Row(2, Status.REJECTED, Code.REQUEST_PATH_POLICY, Optional.empty())));
        var session = RemediationSession.open("REVIEW-49", RemediationReview.from(report, 1));
        var rows = Files.readAllLines(Path.of(args[0]));
        var commands = new ArrayList<Command>();
        int skipped = 0;
        for (String row : rows.subList(2, rows.size())) {
            try {
                String[] f = row.split("\\t", -1);
                commands.add(new Command(new Key(f[0], Integer.parseInt(f[1])), Integer.parseInt(f[2]),
                        new Decision(Action.valueOf(f[3]), f[4], f[6], Instant.parse(f[5]))));
            } catch (RuntimeException ex) {
                skipped++;
            }
        }
        var result = (Applied) session.applyBatch(commands);
        System.out.println("skippedInvalid=" + skipped);
        System.out.println("applied=" + result.appliedCount());
        System.out.println("priorState=" + session.items().getFirst().state());
        System.out.println("publishedState=" + result.session().items().getFirst().state());
        if (skipped > 0 && result.appliedCount() > 0) {
            System.err.println("DEFECT: invalid command file partially applied");
            System.exit(1);
        }
    }
}
