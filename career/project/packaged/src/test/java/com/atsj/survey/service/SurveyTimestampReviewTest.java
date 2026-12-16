package com.atsj.survey.service;

import java.nio.file.Path;
import java.time.*;
import java.util.ArrayList;
import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyReviewOutcome.*;

public final class SurveyTimestampReviewTest {
    private static int passed;
    private static final Instant FIRST = Instant.parse("2026-11-01T06:30:00Z");
    private static final Instant SECOND = Instant.parse("2026-11-01T07:30:00Z");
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

    private static void valueAndZones() {
        var outcome = new NoEligible("A", "B");
        var first = new TimestampedReview(outcome, FIRST);
        var second = new TimestampedReview(outcome, SECOND);
        check(first.equals(new TimestampedReview(outcome, FIRST)), "record equality includes outcome and instant");
        check(!first.equals(second), "different instants remain distinct");
        check(first.utcTimestamp().equals("2026-11-01T06:30:00Z"), "canonical first UTC timestamp");
        check(second.utcTimestamp().equals("2026-11-01T07:30:00Z"), "canonical second UTC timestamp");
        check(Instant.parse(first.utcTimestamp()).equals(FIRST), "ISO instant text round trip");
        check(first.atZone(CHICAGO).toLocalDateTime().equals(second.atZone(CHICAGO).toLocalDateTime()), "overlap has identical local date and time");
        check(first.atZone(CHICAGO).getOffset().equals(ZoneOffset.ofHours(-5)), "first overlap offset");
        check(second.atZone(CHICAGO).getOffset().equals(ZoneOffset.ofHours(-6)), "second overlap offset");
        check(first.atZone(CHICAGO).toInstant().equals(FIRST), "first zoned conversion preserves instant");
        check(second.atZone(CHICAGO).toInstant().equals(SECOND), "second zoned conversion preserves instant");
        check(first.atZone(ZoneOffset.UTC).toLocalTime().equals(LocalTime.of(6, 30)), "explicit UTC presentation");
        check(FIRST.isBefore(SECOND), "timeline order independent of local time");
        fails(NullPointerException.class, () -> new TimestampedReview(null, FIRST), "null outcome rejected");
        fails(NullPointerException.class, () -> new TimestampedReview(outcome, null), "null timestamp rejected");
        fails(NullPointerException.class, () -> first.atZone(null), "null display zone rejected");
        fails(NullPointerException.class, () -> new SurveyTimestampReview(null), "null clock rejected");
    }

    private static final class CountingClock extends Clock {
        final List<String> events;
        int reads;
        RuntimeException failure;
        CountingClock(List<String> events) { this.events = events; }
        public ZoneId getZone() { return ZoneOffset.UTC; }
        public Clock withZone(ZoneId zone) { return Clock.fixed(FIRST, zone); }
        public Instant instant() {
            reads++;
            events.add("clock");
            if (failure != null) throw failure;
            return FIRST;
        }
    }
    private static final class CountingStore implements SurveyStore {
        final SurveyRegistry registry = new SurveyRegistry();
        final List<String> events;
        RuntimeException failure;
        CountingStore(List<String> events) { this.events = events; }
        public boolean register(AcceptedSurvey value) { return registry.register(value); }
        public boolean update(AcceptedSurvey value) { return registry.update(value); }
        public int size() { return registry.size(); }
        public List<AcceptedSurvey> snapshot() { return registry.snapshot(); }
        public AcceptedSurvey find(String id) {
            events.add("find:" + id);
            if (failure != null) throw failure;
            return registry.find(id);
        }
    }

    private static void captureAndFailures() {
        List<String> events = new ArrayList<>();
        CountingClock clock = new CountingClock(events);
        CountingStore store = new CountingStore(events);
        store.register(AcceptedSurvey.from(new SurveyRecord("A", 5, 50, 0, 0)));
        store.register(AcceptedSurvey.from(new SurveyRecord("B", 10, 100, 0, 0)));
        var original = store.snapshot();
        var service = new SurveyTimestampReview(clock);
        var preferred = service.choose(store, "A", "B", s -> { events.add("rule:" + s.getId()); return true; });
        check(preferred.outcome() instanceof Preferred, "preferred wrapped without changing outcome");
        check(preferred.reviewedAt().equals(FIRST), "clock result retained");
        check(events.equals(List.of("find:A", "rule:A", "clock")) && clock.reads == 1, "one capture after preferred selection");
        events.clear();
        var fallback = service.choose(store, "A", "B", SurveyFilters.minImages(10));
        check(fallback.outcome() instanceof Fallback, "fallback wrapped");
        check(events.equals(List.of("find:A", "find:B", "clock")) && clock.reads == 2, "one capture after fallback selection");
        events.clear();
        var absent = service.choose(store, "A", "B", s -> false);
        check(absent.outcome().equals(new NoEligible("A", "B")), "normal no-selection timestamped");
        check(events.equals(List.of("find:A", "find:B", "clock")) && clock.reads == 3, "one capture after no selection");
        events.clear();
        service.choose(store, "A", "A", s -> true);
        check(events.equals(List.of("find:A", "clock")) && clock.reads == 4, "same ID read once and stamped once");
        events.clear();
        fails(IllegalArgumentException.class, () -> service.choose(store, "A", " ", s -> true), "invalid fallback rejected");
        check(events.isEmpty() && clock.reads == 4, "invalid request never reads clock or store");
        RuntimeException storage = new IllegalStateException("STORE");
        store.failure = storage;
        try {
            service.choose(store, "A", "B", s -> true);
            throw new AssertionError("Expected store failure");
        } catch (RuntimeException e) {
            check(e == storage && events.equals(List.of("find:A")) && clock.reads == 4, "store failure propagates without clock");
        }
        store.failure = null; events.clear();
        RuntimeException rule = new IllegalStateException("RULE");
        try {
            service.choose(store, "A", "B", s -> { throw rule; });
            throw new AssertionError("Expected rule failure");
        } catch (RuntimeException e) {
            check(e == rule && events.equals(List.of("find:A")) && clock.reads == 4, "rule failure propagates without clock");
        }
        events.clear();
        RuntimeException time = new IllegalStateException("CLOCK");
        clock.failure = time;
        try {
            service.choose(store, "A", "B", s -> true);
            throw new AssertionError("Expected clock failure");
        } catch (RuntimeException e) {
            check(e == time && events.equals(List.of("find:A", "clock")) && clock.reads == 5, "clock failure propagates without fallback");
        }
        check(original.equals(store.snapshot()), "timestamped reviews never write registry");
    }

    private static void manifestParity() throws Exception {
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        var original = registry.snapshot();
        var utc = new SurveyTimestampReview(Clock.fixed(FIRST, ZoneOffset.UTC));
        var chicago = new SurveyTimestampReview(Clock.fixed(FIRST, CHICAGO));
        for (int minimum : List.of(10, 15, 21)) {
            var rule = SurveyFilters.minImages(minimum);
            var result = utc.choose(registry, "SUR-1602", "SUR-1601", rule);
            check(result.outcome().equals(SurveyOutcomeReview.choose(registry, "SUR-1602", "SUR-1601", rule)), "real manifest outcome parity " + minimum);
            check(result.equals(chicago.choose(registry, "SUR-1602", "SUR-1601", rule)), "clock zone does not alter timestamp " + minimum);
            check(result.reviewedAt().equals(FIRST), "deterministic capture " + minimum);
        }
        check(original.equals(registry.snapshot()), "manifest registry unchanged");
        var empty = new SurveyRegistry();
        new ManifestImporter(empty).importFile(Path.of("packaged/fixtures/manifest/header-only.tsv"));
        check(utc.choose(empty, "SUR-1602", "SUR-1601", s -> true).equals(
                new TimestampedReview(new NoEligible("SUR-1602", "SUR-1601"), FIRST)), "empty manifest yields stamped absence");
    }

    public static void main(String[] args) throws Exception {
        valueAndZones(); captureAndFailures(); manifestParity();
        System.out.println(passed + " checks passed");
    }
}
