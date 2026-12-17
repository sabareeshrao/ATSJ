import java.nio.file.Path;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.RemediationReview;

public final class UncheckedLifecycleProbe {
    private static final class MutableItem {
        String state = "OPEN";
        void setState(String next) { state = next; }
    }

    public static void main(String[] args) throws Exception {
        var report = ManifestValidationReport.validate(Path.of(args[1]), Path.of(args[0]));
        var issue = RemediationReview.from(report, 1).items().getFirst();
        var item = new MutableItem();
        var previous = item;
        System.out.println("Selected physical line=" + issue.row().line());
        System.out.println("Before state=" + item.state);
        item.setState("REVIEWED");
        System.out.println("After unchecked state=" + item.state);
        System.out.println("Prior alias state=" + previous.state);
        if (item.state.equals("REVIEWED")) {
            System.err.println("DEFECT: direct completion bypasses review and mutates prior alias");
            System.exit(1);
        }
    }
}
