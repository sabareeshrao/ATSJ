import java.nio.file.Path;
import com.atsj.survey.service.BatchRequestManifest;
import com.atsj.survey.service.ArtifactReceiptBatch;

public final class AcceptedOnlyReportProbe {
    public static void main(String[] args) throws Exception {
        var manifest = BatchRequestManifest.read(Path.of(args[1]), Path.of(args[0]));
        var batch = ArtifactReceiptBatch.verify(manifest.requests());
        System.out.println("Physical manifest rows=" + manifest.rows().size());
        System.out.println("Naive report rows=" + batch.outcomes().size());
        if (manifest.rows().size() != batch.outcomes().size()) {
            System.err.println("DEFECT: accepted-only report loses rejected physical rows");
            System.exit(1);
        }
    }
}
