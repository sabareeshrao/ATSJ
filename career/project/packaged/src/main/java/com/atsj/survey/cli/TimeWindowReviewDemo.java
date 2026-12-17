package com.atsj.survey.cli;

import java.nio.file.Path;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.List;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.ReviewTimeWindow;
import com.atsj.survey.service.SurveyFilters;
import com.atsj.survey.service.SurveyOutcomeReview;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.service.SurveyReviewWindow;
import com.atsj.survey.service.SurveyTimestampReview;
import com.atsj.survey.service.TimestampedReview;

public final class TimeWindowReviewDemo {
    private static TimestampedReview fixtureReview(SurveyRegistry registry, Instant instant, int minimum) {
        return new SurveyTimestampReview(Clock.fixed(instant, ZoneOffset.UTC))
                .choose(registry, "SUR-1602", "SUR-1601", SurveyFilters.minImages(minimum));
    }

    public static void main(String[] args) throws Exception {
        if (args.length != 3) throw new IllegalArgumentException("Provide manifest, report date and zone");
        LocalDate date = LocalDate.parse(args[1]);
        ZoneId zone = ZoneId.of(args[2]);
        ReviewTimeWindow window = ReviewTimeWindow.forLocalDate(date, zone);
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        var original = registry.snapshot();
        List<TimestampedReview> samples = List.of(
                fixtureReview(registry, window.start().minusNanos(1), 10),
                fixtureReview(registry, window.start(), 15),
                fixtureReview(registry, window.end().minusNanos(1), 21),
                fixtureReview(registry, window.end(), 10));
        var matches = SurveyReviewWindow.within(samples, window);
        System.out.println("Report date=" + date + " zone=" + zone);
        System.out.println("Window UTC=[" + window.start() + ", " + window.end() + ")");
        System.out.println("Elapsed=" + window.elapsed());
        System.out.println("Fixture reviews=" + samples.size() + " matched=" + matches.size());
        for (TimestampedReview review : matches) {
            System.out.println(review.utcTimestamp() + " " + SurveyOutcomeReview.describe(review.outcome()));
        }
        System.out.println("Registry unchanged=" + original.equals(registry.snapshot()));
    }
}
