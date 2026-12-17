package com.atsj.survey.service;

import java.time.Clock;
import java.time.DateTimeException;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.nio.file.Path;
import com.atsj.survey.service.SurveyReviewOutcome.NoEligible;

public final class SurveyReviewWindowTest {
    private static int passed;
    private static final Instant START = Instant.parse("2026-11-01T05:00:00Z");
    private static final Instant END = Instant.parse("2026-11-02T06:00:00Z");
    private static final ZoneId CHICAGO = ZoneId.of("America/Chicago");

    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }
    private static void fails(Class<? extends RuntimeException> type, Runnable task, String label) {
        try {
            task.run();
            throw new AssertionError("Expected " + type.getSimpleName());
        } catch (RuntimeException e) {
            check(type.isInstance(e), label);
        }
    }

    private static void boundariesAndLookback() {
        var window = new ReviewTimeWindow(START, END);
        check(!window.contains(START.minusNanos(1)), "one nanosecond before start excluded");
        check(window.contains(START), "start included");
        check(window.contains(END.minusNanos(1)), "last nanosecond included");
        check(!window.contains(END), "end excluded");
        check(!window.contains(END.plusNanos(1)), "after end excluded");
        check(new ReviewTimeWindow(END, END.plusSeconds(1)).contains(END), "next window owns boundary");
        check(window.elapsed().equals(Duration.ofHours(25)), "elapsed duration computed from instant endpoints");
        var empty = new ReviewTimeWindow(START, START);
        check(empty.elapsed().isZero() && !empty.contains(START), "equal bounds yield empty window");
        var lookback = ReviewTimeWindow.endingAt(END, Duration.ofHours(24));
        check(lookback.start().equals(START.plusSeconds(3600)) && lookback.end().equals(END), "fixed 24h lookback distinct from 25h calendar day");
        check(ReviewTimeWindow.endingAt(END, Duration.ZERO).equals(new ReviewTimeWindow(END, END)), "zero duration yields empty lookback");
        fails(IllegalArgumentException.class, () -> new ReviewTimeWindow(END, START), "reversed endpoints rejected");
        fails(IllegalArgumentException.class, () -> ReviewTimeWindow.endingAt(END, Duration.ofNanos(-1)), "negative lookback rejected");
        fails(NullPointerException.class, () -> new ReviewTimeWindow(null, END), "null start rejected");
        fails(NullPointerException.class, () -> new ReviewTimeWindow(START, null), "null end rejected");
        fails(NullPointerException.class, () -> window.contains(null), "null point rejected");
        fails(NullPointerException.class, () -> ReviewTimeWindow.endingAt(END, null), "null lookback rejected");
        fails(NullPointerException.class, () -> ReviewTimeWindow.endingAt(null, Duration.ofSeconds(1)), "null lookback end rejected");
        fails(DateTimeException.class, () -> ReviewTimeWindow.endingAt(Instant.MIN, Duration.ofNanos(1)), "instant underflow propagates");
    }

    private static void calendarDays() {
        var spring = LocalDate.of(2026, 3, 8);
        var fall = LocalDate.of(2026, 11, 1);
        var springWindow = ReviewTimeWindow.forLocalDate(spring, CHICAGO);
        var fallWindow = ReviewTimeWindow.forLocalDate(fall, CHICAGO);
        check(springWindow.start().equals(Instant.parse("2026-03-08T06:00:00Z")), "spring start UTC");
        check(springWindow.end().equals(Instant.parse("2026-03-09T05:00:00Z")), "spring end UTC");
        check(springWindow.elapsed().equals(Duration.ofHours(23)), "spring calendar day 23 hours");
        check(fallWindow.equals(new ReviewTimeWindow(START, END)), "fall endpoints preserve actual offsets");
        check(fallWindow.elapsed().equals(Duration.ofHours(25)), "fall calendar day 25 hours");
        check(ReviewTimeWindow.forLocalDate(fall, ZoneOffset.UTC).elapsed().equals(Duration.ofHours(24)), "UTC calendar day 24 hours");
        check(ReviewTimeWindow.forLocalDate(fall.plusDays(1), CHICAGO).start().equals(fallWindow.end()), "adjacent calendar windows touch without gaps");
        check(fall.atStartOfDay(CHICAGO).plus(Period.ofDays(1)).toInstant().equals(END), "one calendar day reaches next midnight");
        check(!fall.atStartOfDay(CHICAGO).plus(Duration.ofDays(1)).toInstant().equals(END), "24 elapsed hours do not reach fall next midnight");
        check(LocalDate.of(2026, 1, 31).plus(Period.ofMonths(1)).equals(LocalDate.of(2026, 2, 28)), "calendar month handles shorter February");
        var skipped = ReviewTimeWindow.forLocalDate(LocalDate.of(2011, 12, 30), ZoneId.of("Pacific/Apia"));
        check(skipped.start().equals(skipped.end()) && skipped.elapsed().isZero(), "skipped civil date has empty window");
        fails(NullPointerException.class, () -> ReviewTimeWindow.forLocalDate(null, CHICAGO), "null report date rejected");
        fails(NullPointerException.class, () -> ReviewTimeWindow.forLocalDate(fall, null), "null calendar zone rejected");
    }

    private static TimestampedReview stamp(Instant instant) {
        return new TimestampedReview(new NoEligible("A", "B"), instant);
    }

    private static void immutableFiltering() {
        var window = new ReviewTimeWindow(START, END);
        var start = stamp(START);
        var last = stamp(END.minusNanos(1));
        var source = new ArrayList<>(List.of(stamp(END), last, start, stamp(START.minusNanos(1)), last));
        var original = List.copyOf(source);
        var result = SurveyReviewWindow.within(source, window);
        check(result.equals(List.of(last, start, last)), "encounter order and equal duplicate entries retained");
        check(source.equals(original), "filter leaves input unchanged");
        source.clear();
        check(result.equals(List.of(last, start, last)), "filter owns independent immutable snapshot");
        fails(UnsupportedOperationException.class, () -> result.add(start), "result rejects mutation");
        check(SurveyReviewWindow.within(List.of(), window).isEmpty(), "empty input produces empty result");
        check(SurveyReviewWindow.within(List.of(start), new ReviewTimeWindow(START, START)).isEmpty(), "empty window produces empty result");
        fails(NullPointerException.class, () -> SurveyReviewWindow.within(null, window), "null list rejected");
        fails(NullPointerException.class, () -> SurveyReviewWindow.within(List.of(start), null), "null window rejected");
        fails(NullPointerException.class, () -> SurveyReviewWindow.within(Arrays.asList(stamp(END), null), window), "null entry rejected even when no valid matches");
    }

    private static void manifestIntegration() throws Exception {
        var registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        var original = registry.snapshot();
        var preferred = new SurveyTimestampReview(Clock.fixed(START, ZoneOffset.UTC))
                .choose(registry, "SUR-1602", "SUR-1601", SurveyFilters.minImages(10));
        var fallback = new SurveyTimestampReview(Clock.fixed(END.minusNanos(1), ZoneOffset.UTC))
                .choose(registry, "SUR-1602", "SUR-1601", SurveyFilters.minImages(15));
        var absent = new SurveyTimestampReview(Clock.fixed(START, ZoneOffset.UTC))
                .choose(registry, "SUR-1602", "SUR-1601", SurveyFilters.minImages(21));
        var excluded = new SurveyTimestampReview(Clock.fixed(END, ZoneOffset.UTC))
                .choose(registry, "SUR-1602", "SUR-1601", SurveyFilters.minImages(10));
        var result = SurveyReviewWindow.within(List.of(preferred, excluded, fallback, absent),
                ReviewTimeWindow.forLocalDate(LocalDate.of(2026, 11, 1), CHICAGO));
        check(result.equals(List.of(preferred, fallback, absent)), "manifest outcomes filtered by time, including absence");
        check(result.get(0).outcome() instanceof SurveyReviewOutcome.Preferred, "preferred outcome preserved");
        check(result.get(1).outcome() instanceof SurveyReviewOutcome.Fallback, "fallback outcome preserved");
        check(result.get(2).outcome() instanceof NoEligible, "no eligible outcome preserved");
        check(original.equals(registry.snapshot()), "manifest registry unchanged");
    }

    public static void main(String[] args) throws Exception {
        boundariesAndLookback(); calendarDays(); immutableFiltering(); manifestIntegration();
        System.out.println(passed + " checks passed");
    }
}
