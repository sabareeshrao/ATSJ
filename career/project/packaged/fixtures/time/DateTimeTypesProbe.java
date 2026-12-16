import java.time.*;
import java.time.format.DateTimeFormatter;

public class DateTimeTypesProbe {
    public static void main(String[] args) {
        Instant point = Instant.parse("2026-11-01T06:30:00Z");
        ZoneId zone = ZoneId.of("America/Chicago");
        ZonedDateTime regional = point.atZone(zone);
        LocalDate date = regional.toLocalDate();
        LocalTime time = regional.toLocalTime();
        LocalDateTime local = regional.toLocalDateTime();
        OffsetDateTime offset = regional.toOffsetDateTime();
        System.out.println("Instant=" + point);
        System.out.println("LocalDate=" + date);
        System.out.println("LocalTime=" + time);
        System.out.println("LocalDateTime=" + local);
        System.out.println("OffsetDateTime=" + offset);
        System.out.println("ZonedDateTime=" + regional);
        System.out.println("UTC round trip=" + Instant.parse(DateTimeFormatter.ISO_INSTANT.format(point)).equals(point));
        System.out.println("Offset round trip=" + offset.toInstant().equals(point));
        System.out.println("Fixed clock=" + Clock.fixed(point, ZoneOffset.UTC).instant());
    }
}
