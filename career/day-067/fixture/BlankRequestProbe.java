import com.atsj.survey.service.ManifestIntakeComposition;
import com.atsj.survey.service.ManifestIntakeSettings;
import com.atsj.survey.service.ManifestIntakeReceiptText;
import java.nio.file.Path;

public final class BlankRequestProbe {
    public static void main(String[] args) throws Exception {
        var session = ManifestIntakeComposition.local(ManifestIntakeSettings.defaults());
        try {
            var receipt = session.importFileIfVersion(Path.of(""), 0);
            System.out.println(ManifestIntakeReceiptText.format(receipt));
            System.out.println("version=" + session.snapshot().version() + " total=" + session.snapshot().surveys().size());
            throw new AssertionError("Blank path was not rejected at the application request boundary");
        } catch (IllegalArgumentException expected) {
            System.out.println("Blank request rejected: " + expected.getMessage());
        }
    }
}
