import java.nio.file.*;
import com.atsj.survey.service.*;
import com.atsj.survey.domain.AcceptedSurvey;

public class FileAcceptance {
    public static void main(String[] args) throws Exception {
        Path file = Files.createTempFile("atsj-accept-", ".tsv");
        String head = "id\tcount\tbytes\tlatitude\tlongitude\n";
        try {
            BatchSurveyStore store = new BatchSurveyStore();
            var intake = new ParallelManifestIntake(new LocalSurveyBatchAdapter(store), 2);
            Files.writeString(file, head + "SUR-A\t2\t100\t30\t-97\nSUR-B\t3\t200\t30\t-97\n");
            var accepted = intake.importFile(file);
            System.out.println("Valid manifest: " + accepted);
            if (!accepted.toString().equals("Submitted[result=Applied[inserted=2, replaced=0, total=2]]"))
                throw new AssertionError("acceptance");
            Files.writeString(file, head + "SUR-C\t1\t100\t30\t-97\nSUR-D\t0\t100\t30\t-97\n");
            var invalid = intake.importFile(file);
            System.out.println("Invalid manifest: " + invalid);
            if (!invalid.equals(new ParallelManifestIntake.InvalidRow(3, "INVALID_COUNT")))
                throw new AssertionError("rejection");
            var ids = store.snapshot().stream().map(AcceptedSurvey::getId).toList();
            System.out.println("Retained order: " + ids);
            System.out.println("Retained image count: " + store.snapshot().stream().mapToInt(AcceptedSurvey::getCount).sum());
            if (!ids.equals(java.util.List.of("SUR-A", "SUR-B")) || store.find("SUR-C") != null)
                throw new AssertionError("prefix leaked");
        } finally { Files.delete(file); }
        System.out.println("Temporary manifest removed: " + !Files.exists(file));
    }
}
