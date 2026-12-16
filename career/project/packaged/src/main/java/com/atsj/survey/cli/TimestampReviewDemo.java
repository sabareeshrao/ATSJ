package com.atsj.survey.cli;

import java.nio.file.Path;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZoneOffset;
import com.atsj.survey.service.*;

public final class TimestampReviewDemo {
    public static void main(String[] args) throws Exception {
        if (args.length != 6) throw new IllegalArgumentException(
                "Provide manifest, preferred ID, fallback ID, minimum images, instant, display zone");
        Instant fixedInstant = Instant.parse(args[4]);
        ZoneId displayZone = ZoneId.of(args[5]);
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        var original = registry.snapshot();
        var rule = SurveyFilters.minImages(Integer.parseInt(args[3]));
        var review = new SurveyTimestampReview(Clock.fixed(fixedInstant, ZoneOffset.UTC));
        TimestampedReview result = review.choose(registry, args[1], args[2], rule);
        System.out.println("Outcome=" + SurveyOutcomeReview.describe(result.outcome()));
        System.out.println("ReviewedAt=" + result.utcTimestamp());
        System.out.println("Display=" + result.atZone(displayZone));
        System.out.println("Instant round trip=" + Instant.parse(result.utcTimestamp()).equals(fixedInstant));
        System.out.println("Outcome parity=" + result.outcome().equals(
                SurveyOutcomeReview.choose(registry, args[1], args[2], rule)));
        System.out.println("Registry unchanged=" + original.equals(registry.snapshot()));
    }
}
