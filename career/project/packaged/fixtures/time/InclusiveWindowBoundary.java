import java.time.Instant;

public class InclusiveWindowBoundary {
    static boolean includes(Instant start, Instant end, Instant point) {
        return !point.isBefore(start) && !point.isAfter(end);
    }
    public static void main(String[] args) {
        Instant start = Instant.parse("2026-11-01T05:00:00Z");
        Instant boundary = Instant.parse("2026-11-02T06:00:00Z");
        Instant nextEnd = Instant.parse("2026-11-03T06:00:00Z");
        boolean first = includes(start, boundary, boundary);
        boolean second = includes(boundary, nextEnd, boundary);
        System.out.println("Boundary included in first window=" + first);
        System.out.println("Boundary included in second window=" + second);
        if (first && second) throw new AssertionError("Adjacent inclusive windows duplicate the boundary review");
    }
}
