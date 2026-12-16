import java.time.*;
import com.atsj.survey.service.SurveyReviewOutcome.NoEligible;
import com.atsj.survey.service.TimestampedReview;

public class UnambiguousInstantTimestamp {
    public static void main(String[] args) {
        ZoneId chicago = ZoneId.of("America/Chicago");
        var outcome = new NoEligible("A", "B");
        var first = new TimestampedReview(outcome, Instant.parse("2026-11-01T06:30:00Z"));
        var second = new TimestampedReview(outcome, Instant.parse("2026-11-01T07:30:00Z"));
        System.out.println("First UTC=" + first.utcTimestamp() + " local=" + first.atZone(chicago));
        System.out.println("Second UTC=" + second.utcTimestamp() + " local=" + second.atZone(chicago));
        if (!first.reviewedAt().isBefore(second.reviewedAt())
                || first.utcTimestamp().equals(second.utcTimestamp())
                || !first.atZone(chicago).toInstant().equals(first.reviewedAt())
                || !second.atZone(chicago).toInstant().equals(second.reviewedAt())) {
            throw new AssertionError("Instant identity lost");
        }
        System.out.println("PASS Distinct instants retained across the overlap");
    }
}
