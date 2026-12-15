public class RouteDemo {
    public static void main(String[] args) {
        for (SourceCategory source : SourceCategory.values()) {
            System.out.println(source.name() + " -> " + RoutePolicy.queue(source));
        }
        System.out.println("IMPORT 99: " + RoutePolicy.priority(SourceCategory.IMPORT, 99));
        System.out.println("IMPORT 100: " + RoutePolicy.priority(SourceCategory.IMPORT, 100));
        System.out.println("PARTNER 100: " + RoutePolicy.priority(SourceCategory.PARTNER, 100));
        try { RoutePolicy.queue(null); }
        catch (IllegalArgumentException e) { System.out.println("Null: " + e.getMessage()); }
    }
}
