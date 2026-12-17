import com.atsj.survey.service.ProcessingReference;

public class FullReferenceValidationProbe {
    public static void main(String[] args) {
        String invalid = "LOG: PR-20261216-000042 trailing";
        try {
            ProcessingReference.parse(invalid);
            throw new AssertionError("Invalid reference was accepted");
        } catch (IllegalArgumentException e) {
            if (!"INVALID_REFERENCE_SHAPE".equals(e.getMessage())) throw e;
            System.out.println("Rejected contaminated input: " + e.getMessage());
        }
        ProcessingReference reference = ProcessingReference.parse("PR-20261216-000042");
        if (!reference.canonical().equals("PR-20261216-000042")) throw new AssertionError("Wrong canonical reference");
        System.out.println("Accepted=" + reference.canonical());
        System.out.println("Date=" + reference.date() + " sequence=" + reference.sequence());
        System.out.println("PASS Whole-field validation");
    }
}
