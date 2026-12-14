public class AmbiguousNullDraft {
    static String label(String value) { return "String"; }
    static String label(Integer value) { return "Integer"; }
    public static void main(String[] args) {
        System.out.println(label(null));
    }
}
