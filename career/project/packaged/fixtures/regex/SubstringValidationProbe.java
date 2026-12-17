import java.util.regex.Pattern;

public class SubstringValidationProbe {
    private static final Pattern REF = Pattern.compile("PR-[0-9]{8}-[0-9]{6}");
    public static void main(String[] args) {
        String invalid = "LOG: PR-20261216-000042 trailing";
        boolean accepted = REF.matcher(invalid).find();
        System.out.println("Raw input=" + invalid);
        System.out.println("Substring validator accepted=" + accepted);
        if (accepted) throw new AssertionError("Substring matching accepted invalid processing reference");
    }
}
