package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyReviewOutcome.Preferred;
import com.atsj.survey.service.SurveyReviewOutcome.Fallback;
import com.atsj.survey.service.SurveyReviewOutcome.NoEligible;

public final class SurveyOutcomeReviewTest {
    private static int passed;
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
    private static AcceptedSurvey survey(String id, int count) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, count * 10L, 0, 0));
    }

    private static final class CountingStore implements SurveyStore {
        final SurveyRegistry registry = new SurveyRegistry();
        final List<String> reads = new ArrayList<>();
        RuntimeException failure;
        public boolean register(AcceptedSurvey value) { return registry.register(value); }
        public boolean update(AcceptedSurvey value) { return registry.update(value); }
        public int size() { return registry.size(); }
        public List<AcceptedSurvey> snapshot() { return registry.snapshot(); }
        public AcceptedSurvey find(String id) {
            reads.add(id);
            if (failure != null) throw failure;
            return registry.find(id);
        }
    }

    private static void variantsAndDispatch() {
        SurveyReviewValue value = new SurveyReviewValue("A", 5, 50);
        SurveyReviewOutcome preferred = new Preferred(value);
        SurveyReviewOutcome fallback = new Fallback(value);
        SurveyReviewOutcome none = new NoEligible("A", "B");
        check(preferred instanceof Preferred p && p.value().equals(value), "instanceof binding obtains typed preferred payload");
        check(fallback instanceof Fallback f && f.value().equals(value), "fallback carries same value type");
        check(none instanceof NoEligible n && n.preferredId().equals("A") && n.fallbackId().equals("B"), "empty outcome preserves both input IDs");
        check(preferred.equals(new Preferred(value)), "variant equality uses record values");
        check(!preferred.equals(fallback), "equal payloads with different variants are distinct");
        check(SurveyOutcomeReview.describe(preferred).equals("PREFERRED id=A images=5 bytes=50"), "preferred dispatch extracts nested components");
        check(SurveyOutcomeReview.describe(fallback).equals("FALLBACK id=A images=5 bytes=50"), "fallback dispatch extracts nested components");
        check(SurveyOutcomeReview.describe(none).equals("NO_ELIGIBLE preferred=A fallback=B"), "empty dispatch extracts both IDs");
        check(SurveyOutcomeReview.selected(preferred).equals(Optional.of(value)), "preferred optional bridge");
        check(SurveyOutcomeReview.selected(fallback).equals(Optional.of(value)), "fallback optional bridge");
        check(SurveyOutcomeReview.selected(none).isEmpty(), "empty optional bridge");
        fails(NullPointerException.class, () -> new Preferred(null), "preferred rejects null value");
        fails(NullPointerException.class, () -> new Fallback(null), "fallback rejects null value");
        fails(IllegalArgumentException.class, () -> new NoEligible(null, "B"), "empty result rejects null preferred");
        fails(IllegalArgumentException.class, () -> new NoEligible("A", " "), "empty result rejects blank fallback");
        fails(NullPointerException.class, () -> SurveyOutcomeReview.describe(null), "formatter rejects null outcome explicitly");
        fails(NullPointerException.class, () -> SurveyOutcomeReview.selected(null), "bridge rejects null outcome");
    }

    private static void selectionSemantics() {
        CountingStore store = new CountingStore();
        store.register(survey("A", 5)); store.register(survey("B", 10));
        List<AcceptedSurvey> original = store.snapshot();
        List<String> visited = new ArrayList<>();
        Predicate<AcceptedSurvey> rule = s -> { visited.add(s.getId()); return s.getCount() >= 5; };
        SurveyReviewOutcome p = SurveyOutcomeReview.choose(store, "A", "B", rule);
        check(p.equals(new Preferred(new SurveyReviewValue("A", 5, 50))), "preferred selected when eligible");
        check(store.reads.equals(List.of("A")) && visited.equals(List.of("A")), "preferred selection does not read or evaluate fallback");
        store.reads.clear(); visited.clear();
        SurveyReviewOutcome f = SurveyOutcomeReview.choose(store, "missing", "B", rule);
        check(f.equals(new Fallback(new SurveyReviewValue("B", 10, 100))), "missing preferred uses typed fallback");
        check(store.reads.equals(List.of("missing", "B")) && visited.equals(List.of("B")), "missing preferred skips rule and reads fallback once");
        store.reads.clear();
        check(SurveyOutcomeReview.choose(store, "A", "B", SurveyFilters.minImages(10)) instanceof Fallback, "ineligible preferred classified as fallback");
        check(store.reads.equals(List.of("A", "B")), "ineligible preferred and fallback read once each");
        store.reads.clear();
        check(SurveyOutcomeReview.choose(store, "A", "B", SurveyFilters.minImages(11)).equals(new NoEligible("A", "B")), "both ineligible produce explicit empty variant");
        check(store.reads.equals(List.of("A", "B")), "empty result preserves fallback lookup order");
        store.reads.clear();
        check(SurveyOutcomeReview.choose(store, "A", "A", s -> true) instanceof Preferred, "same eligible ID uses preferred variant");
        check(store.reads.equals(List.of("A")), "same selected ID read once");
        store.reads.clear();
        check(SurveyOutcomeReview.choose(store, "missing", "missing", s -> true).equals(new NoEligible("missing", "missing")), "same absent ID produces empty variant");
        check(store.reads.equals(List.of("missing")), "same missing ID read once");
        check(SurveyOutcomeReview.choose(store, "a", "B", s -> true) instanceof Fallback, "ID matching remains case sensitive");
        check(original.equals(store.snapshot()), "typed selection never writes registry");
    }

    private static void failureContracts() {
        CountingStore store = new CountingStore();
        store.register(survey("A", 5));
        fails(IllegalArgumentException.class, () -> SurveyOutcomeReview.choose(null, "A", "B", s -> true), "missing store rejected");
        fails(IllegalArgumentException.class, () -> SurveyOutcomeReview.choose(store, " ", "B", s -> true), "invalid preferred rejected");
        fails(IllegalArgumentException.class, () -> SurveyOutcomeReview.choose(store, "A", null, s -> true), "invalid fallback rejected before preferred read");
        fails(IllegalArgumentException.class, () -> SurveyOutcomeReview.choose(store, "A", "B", null), "null rule rejected");
        check(store.reads.isEmpty(), "all invalid requests rejected before any store read");
        RuntimeException storageFailure = new IllegalStateException("STORAGE");
        store.failure = storageFailure;
        try {
            SurveyOutcomeReview.choose(store, "A", "B", s -> true);
            throw new AssertionError("Expected store failure");
        } catch (RuntimeException e) {
            check(e == storageFailure && store.reads.equals(List.of("A")), "store failure propagates unchanged without fallback");
        }
        store.failure = null; store.reads.clear();
        RuntimeException ruleFailure = new IllegalStateException("RULE");
        try {
            SurveyOutcomeReview.choose(store, "A", "B", s -> { throw ruleFailure; });
            throw new AssertionError("Expected rule failure");
        } catch (RuntimeException e) {
            check(e == ruleFailure && store.reads.equals(List.of("A")), "rule failure propagates unchanged without fallback");
        }
    }

    private static void manifestParity() throws Exception {
        SurveyRegistry store = new SurveyRegistry();
        new ManifestImporter(store).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        List<AcceptedSurvey> original = store.snapshot();
        for (int minimum : List.of(10, 15, 21)) {
            Predicate<AcceptedSurvey> rule = SurveyFilters.minImages(minimum);
            SurveyReviewOutcome outcome = SurveyOutcomeReview.choose(store, "SUR-1602", "SUR-1601", rule);
            check(SurveyOutcomeReview.selected(outcome).equals(SurveyRecordReview.choose(store, "SUR-1602", "SUR-1601", rule)), "real manifest optional parity at " + minimum);
            check(switch (minimum) {
                case 10 -> outcome instanceof Preferred p && p.value().id().equals("SUR-1602");
                case 15 -> outcome instanceof Fallback f && f.value().id().equals("SUR-1601");
                case 21 -> outcome instanceof NoEligible;
                default -> false;
            }, "real manifest typed variant at " + minimum);
        }
        check(original.equals(store.snapshot()), "real manifest registry unchanged");
        SurveyRegistry empty = new SurveyRegistry();
        new ManifestImporter(empty).importFile(Path.of("packaged/fixtures/manifest/header-only.tsv"));
        check(SurveyOutcomeReview.choose(empty, "SUR-1602", "SUR-1601", s -> true) instanceof NoEligible, "header-only manifest produces explicit empty variant");
    }

    public static void main(String[] args) throws Exception {
        variantsAndDispatch(); selectionSemantics(); failureContracts(); manifestParity();
        System.out.println(passed + " checks passed");
    }
}
