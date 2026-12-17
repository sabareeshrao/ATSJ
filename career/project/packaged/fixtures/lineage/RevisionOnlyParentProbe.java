import java.nio.file.Path;
import com.atsj.survey.service.RemediationSnapshotCodec;

public class RevisionOnlyParentProbe {
    public static void main(String[] args) throws Exception {
        var expected = RemediationSnapshotCodec.read(Path.of(args[0]));
        var substitute = RemediationSnapshotCodec.read(Path.of(args[1]));
        boolean naive = expected.reviewId().equals(substitute.reviewId())
                && expected.items().stream().map(i -> i.history().size()).toList()
                .equals(substitute.items().stream().map(i -> i.history().size()).toList());
        boolean sameHistory = expected.items().getFirst().history().equals(substitute.items().getFirst().history());
        System.out.println("naiveAccepted=" + naive + " sameHistory=" + sameHistory);
        System.out.println("expectedReason=" + expected.items().getFirst().history().getFirst().decision().reason());
        System.out.println("substituteReason=" + substitute.items().getFirst().history().getFirst().decision().reason());
        if (naive && !sameHistory) throw new AssertionError("DEFECT: revision-only parent guard accepted divergent history");
    }
}
