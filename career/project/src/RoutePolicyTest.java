public class RoutePolicyTest {
    private static void check(String label, boolean ok) {
        if (!ok) throw new AssertionError(label);
        System.out.println("PASS " + label);
    }
    public static void main(String[] args) {
        check("manual route", RoutePolicy.queue(SourceCategory.MANUAL).equals("REVIEW"));
        check("import route", RoutePolicy.queue(SourceCategory.IMPORT).equals("BULK"));
        check("partner route", RoutePolicy.queue(SourceCategory.PARTNER).equals("PARTNER_CHECK"));
        for (SourceCategory source : SourceCategory.values()) {
            check("statement parity " + source, RoutePolicy.queue(source).equals(RouteStatement.route(source)));
        }
        check("import below threshold", RoutePolicy.priority(SourceCategory.IMPORT, 99).equals("NORMAL"));
        check("import at threshold", RoutePolicy.priority(SourceCategory.IMPORT, 100).equals("HIGH"));
        check("partner not import", RoutePolicy.priority(SourceCategory.PARTNER, 100).equals("NORMAL"));
        boolean nullRejected = false;
        try { RoutePolicy.queue(null); }
        catch (IllegalArgumentException e) { nullRejected = "INVALID_SOURCE".equals(e.getMessage()); }
        check("null route rejected", nullRejected);
        boolean countRejected = false;
        try { RoutePolicy.priority(SourceCategory.IMPORT, 0); }
        catch (IllegalArgumentException e) { countRejected = "INVALID_COUNT".equals(e.getMessage()); }
        check("invalid count rejected", countRejected);
        check("external parser preserved", SourceCategory.fromExternal("IMPORT") == SourceCategory.IMPORT);
        System.out.println("12 checks passed");
    }
}
