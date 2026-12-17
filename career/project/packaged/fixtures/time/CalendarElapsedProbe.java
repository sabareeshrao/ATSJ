import java.time.Duration;
import java.time.LocalDate;
import java.time.Period;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class CalendarElapsedProbe {
    public static void main(String[] args) {
        ZoneId chicago = ZoneId.of("America/Chicago");
        for (LocalDate date : new LocalDate[]{LocalDate.of(2026, 3, 8), LocalDate.of(2026, 11, 1)}) {
            ZonedDateTime start = date.atStartOfDay(chicago);
            ZonedDateTime calendarEnd = start.plus(Period.ofDays(1));
            ZonedDateTime elapsedEnd = start.plus(Duration.ofDays(1));
            System.out.println("Date=" + date + " start=" + start);
            System.out.println("Calendar end=" + calendarEnd);
            System.out.println("Elapsed 24h end=" + elapsedEnd);
            System.out.println("Calendar day hours=" + Duration.between(start.toInstant(), calendarEnd.toInstant()).toHours());
        }
        LocalDate january = LocalDate.of(2026, 1, 31);
        System.out.println("One calendar month after Jan 31=" + january.plus(Period.ofMonths(1)));
        System.out.println("Calendar period=" + Period.between(january, LocalDate.of(2026, 3, 31)));
        System.out.println("Elapsed duration=" + Duration.ofMinutes(90));
    }
}
