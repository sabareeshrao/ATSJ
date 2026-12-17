import java.nio.file.Path;
import com.atsj.survey.service.ArtifactReceiptCodec;

public class FailFastReceiptProbe {
    public static void main(String[] args) throws Exception {
        int completed = 0;
        try {
            for (String path : args) {
                ArtifactReceiptCodec.read(Path.of(path));
                completed++;
                System.out.println("Decoded receipt " + completed);
            }
        } catch (IllegalArgumentException ex) {
            System.out.println("Completed=" + completed + "; requested=" + args.length);
            throw new AssertionError("Failure aborted later receipt validation", ex);
        }
    }
}
