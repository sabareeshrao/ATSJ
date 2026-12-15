public class RouteStatement {
    static String route(SourceCategory source) {
        if (source == null) throw new IllegalArgumentException("INVALID_SOURCE");
        String queue;
        switch (source) {
            case MANUAL: queue = "REVIEW"; break;
            case IMPORT: queue = "BULK"; break;
            case PARTNER: queue = "PARTNER_CHECK"; break;
            default: throw new IllegalArgumentException("UNKNOWN_SOURCE");
        }
        return queue;
    }
    public static void main(String[] args) {
        for (SourceCategory source : SourceCategory.values()) {
            System.out.println(source + " -> " + route(source));
        }
    }
}
