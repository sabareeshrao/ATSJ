import java.nio.file.Path;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.ManifestValidationReport.Status;

public final class FirstKReviewProbe {
    public static void main(String[] args) throws Exception {
        var report = ManifestValidationReport.validate(Path.of(args[1]), Path.of(args[0]));
        var naive = report.rows().stream().filter(row -> row.status() != Status.MATCH).limit(3).toList();
        System.out.println("Naive first-three lines=" + naive.stream().map(ManifestValidationReport.Row::line).toList());
        var laterPaths = report.rows().stream().filter(row -> row.code() == ManifestValidationReport.Code.REQUEST_PATH_POLICY).toList();
        System.out.println("Higher-priority path review lines=" + laterPaths.stream().map(ManifestValidationReport.Row::line).toList());
        if (!naive.containsAll(laterPaths)) {
            System.err.println("DEFECT: first-k selection omits higher-priority late rows");
            System.exit(1);
        }
    }
}
