public class IncompleteRouteDraft {
    static String route(SourceCategory source) {
        return switch (source) {
            case MANUAL -> "REVIEW";
            case IMPORT -> "BULK";
        };
    }
}
