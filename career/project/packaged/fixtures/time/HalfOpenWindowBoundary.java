import java.time.Instant;
import com.atsj.survey.service.ReviewTimeWindow;

public class HalfOpenWindowBoundary {
    public static void main(String[] args) {
        Instant start = Instant.parse("2026-11-01T05:00:00Z");
        Instant boundary = Instant.parse("2026-11-02T06:00:00Z");
        Instant nextEnd = Instant.parse("2026-11-03T06:00:00Z");
        var first = new ReviewTimeWindow(start, boundary);
        var second = new ReviewTimeWindow(boundary, nextEnd);
        System.out.println("Boundary included in first window=" + first.contains(boundary));
        System.out.println("Boundary included in second window=" + second.contains(boundary));
        System.out.println("Last nanosecond included=" + first.contains(boundary.minusNanos(1)));
        if (first.contains(boundary) || !second.contains(boundary)
                || !first.contains(boundary.minusNanos(1))) throw new AssertionError("Half-open boundary violated");
        System.out.println("PASS Boundary belongs to exactly one adjacent window");
    }
}
