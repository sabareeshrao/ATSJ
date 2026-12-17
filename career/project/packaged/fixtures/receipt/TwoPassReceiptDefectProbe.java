import java.nio.file.Files;
import java.nio.file.Path;
import com.atsj.survey.service.ArtifactSha256;

public class TwoPassReceiptDefectProbe {
    public static void main(String[] args) throws Exception {
        Path path = Path.of(args[0]);
        Files.writeString(path, "abc");
        long sizeBefore = Files.size(path);
        Files.writeString(path, "abcd");
        String digestAfter = ArtifactSha256.digest(path);
        long sizeAfter = Files.size(path);
        System.out.println("Recorded size=" + sizeBefore + "; actual changed bytes=" + sizeAfter);
        System.out.println("Digest of later content=" + digestAfter);
        if (sizeBefore != sizeAfter) throw new AssertionError("Split observations produced inconsistent receipt");
    }
}
