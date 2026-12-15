public class RouteFallthroughDraft {
    static String route(SourceCategory source) {
        String queue = "UNASSIGNED";
        switch (source) {
            case MANUAL: queue = "REVIEW";
            case IMPORT: queue = "BULK"; break;
            case PARTNER: queue = "PARTNER_CHECK"; break;
        }
        return queue;
    }
    public static void main(String[] args) {
        for (SourceCategory source : SourceCategory.values()) {
            System.out.println(source + " -> " + route(source));
        }
    }
}
