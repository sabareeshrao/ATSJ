import java.time.*;

public class AmbiguousLocalTimestamp {
    public static void main(String[] args) {
        ZoneId chicago = ZoneId.of("America/Chicago");
        Instant first = Instant.parse("2026-11-01T06:30:00Z");
        Instant second = Instant.parse("2026-11-01T07:30:00Z");
        LocalDateTime firstKey = first.atZone(chicago).toLocalDateTime();
        LocalDateTime secondKey = second.atZone(chicago).toLocalDateTime();
        System.out.println("First local key=" + firstKey);
        System.out.println("Second local key=" + secondKey);
        if (firstKey.equals(secondKey)) {
            throw new AssertionError("Distinct review instants collapsed to the same local timestamp");
        }
    }
}
