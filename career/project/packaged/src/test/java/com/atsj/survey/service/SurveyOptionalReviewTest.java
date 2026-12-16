package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.function.Predicate;
import java.util.function.Supplier;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class SurveyOptionalReviewTest {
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
        public boolean register(AcceptedSurvey s) { return registry.register(s); }
        public boolean update(AcceptedSurvey s) { return registry.update(s); }
        public AcceptedSurvey find(String id) {
            reads.add(id);
            if (failure != null) throw failure;
            return registry.find(id);
        }
        public int size() { return registry.size(); }
        public List<AcceptedSurvey> snapshot() { return registry.snapshot(); }
    }

    private static void lookup() {
        CountingStore store = new CountingStore();
        AcceptedSurvey a = survey("A", 5);
        store.register(a);
        check(SurveyOptionalReview.lookup(store, "A").orElseThrow() == a, "present survey wraps original value");
        check(SurveyOptionalReview.lookup(store, "a").isEmpty(), "exact case-sensitive absent lookup");
        check(SurveyOptionalReview.lookup(store, "missing").isEmpty(), "missing survey returns empty");
        check(store.registry.find("missing") == null, "legacy null API unchanged");
        check(SurveyOptionalReview.requireKnown(store, "A") == a, "required existing survey");
        try {
            SurveyOptionalReview.requireKnown(store, "missing");
            throw new AssertionError("Expected named missing error");
        } catch (NoSuchElementException e) {
            check(e.getMessage().equals("SURVEY_NOT_FOUND: missing"), "required lookup reports named missing error");
        }
        fails(NullPointerException.class, () -> Optional.of(null), "of rejects null");
        check(Optional.ofNullable(null).isEmpty(), "ofNullable turns null into empty");
        fails(NoSuchElementException.class, () -> Optional.empty().get(), "unchecked empty get fails");
    }

    private static void selection() {
        CountingStore store = new CountingStore();
        AcceptedSurvey a = survey("A", 5), b = survey("B", 12);
        store.register(a); store.register(b);
        List<String> visited = new ArrayList<>();
        Predicate<AcceptedSurvey> eligible = s -> { visited.add(s.getId()); return s.getCount() >= 5; };
        check(SurveyOptionalReview.choose(store, "A", "B", eligible).orElseThrow() == a, "eligible preferred wins");
        check(store.reads.equals(List.of("A")) && visited.equals(List.of("A")), "fallback lookup and predicate remain lazy");
        store.reads.clear(); visited.clear();
        check(SurveyOptionalReview.choose(store, "missing", "B", eligible).orElseThrow() == b, "missing preferred uses fallback");
        check(store.reads.equals(List.of("missing", "B")) && visited.equals(List.of("B")), "empty preferred skips predicate");
        store.reads.clear();
        check(SurveyOptionalReview.choose(store, "A", "B", SurveyFilters.minImages(10)).orElseThrow() == b, "ineligible preferred uses eligible fallback");
        check(store.reads.equals(List.of("A", "B")), "fallback read after preferred rejection");
        check(SurveyOptionalReview.choose(store, "A", "B", SurveyFilters.minImages(20)).isEmpty(), "both ineligible gives empty");
        check(SurveyOptionalReview.choose(store, "missing", "other", eligible).isEmpty(), "both missing gives empty");
        store.reads.clear(); visited.clear();
        check(SurveyOptionalReview.choose(store, "A", "A", s -> { visited.add(s.getId()); return false; }).isEmpty(), "same ineligible ID gives empty");
        check(store.reads.equals(List.of("A")) && visited.equals(List.of("A")), "same ID evaluated once");
        check(store.snapshot().equals(List.of(a, b)), "selection does not mutate registry");
    }

    private static void validation() {
        CountingStore store = new CountingStore();
        store.register(survey("A", 5));
        fails(IllegalArgumentException.class, () -> SurveyOptionalReview.lookup(null, "A"), "missing store rejected");
        fails(IllegalArgumentException.class, () -> SurveyOptionalReview.lookup(store, " "), "blank ID rejected");
        fails(IllegalArgumentException.class, () -> SurveyOptionalReview.lookup(store, null), "null ID rejected");
        fails(IllegalArgumentException.class, () -> SurveyOptionalReview.choose(store, "A", " ", s -> true), "invalid fallback rejected even when primary present");
        fails(IllegalArgumentException.class, () -> SurveyOptionalReview.eligible(store, "A", null), "null filter rejected");
        fails(IllegalArgumentException.class, () -> SurveyOptionalReview.choose(store, "A", "B", null), "null choice filter rejected");
        check(store.reads.isEmpty(), "invalid requests do not read store");
        IllegalStateException failure = new IllegalStateException("STORE_FAILURE");
        store.failure = failure;
        try {
            SurveyOptionalReview.choose(store, "A", "B", s -> true);
            throw new AssertionError("Expected store failure");
        } catch (IllegalStateException e) {
            check(e == failure && store.reads.equals(List.of("A")), "store failure propagates without fallback");
        }
        store.failure = null; store.reads.clear();
        try {
            SurveyOptionalReview.choose(store, "A", "B", s -> { throw failure; });
            throw new AssertionError("Expected predicate failure");
        } catch (IllegalStateException e) {
            check(e == failure && store.reads.equals(List.of("A")), "predicate failure propagates without fallback");
        }
    }

    private static void composition() {
        List<String> calls = new ArrayList<>();
        Supplier<String> fallback = () -> { calls.add("computed"); return "default"; };
        Optional<String> present = Optional.of("A");
        check(present.orElse(fallback.get()).equals("A") && calls.size() == 1, "orElse evaluates argument eagerly");
        calls.clear();
        check(present.orElseGet(fallback).equals("A") && calls.isEmpty(), "orElseGet skips present fallback");
        check(Optional.<String>empty().orElseGet(fallback).equals("default") && calls.size() == 1, "orElseGet evaluates empty fallback once");
        check(present.map(String::length).orElseThrow() == 1, "map transforms present value");
        check(Optional.<String>empty().map(s -> { throw new AssertionError(); }).isEmpty(), "map skips empty value");
        check(SurveyOptionalReview.eligible(new SurveyRegistry(), "missing", s -> { throw new AssertionError(); }).isEmpty(), "filter skips empty value");
        check(present.map(s -> (String)null).isEmpty(), "map null result becomes empty");
        check(present.flatMap(s -> Optional.of(s.length())).orElseThrow() == 1, "flatMap composes optional result");
        fails(NullPointerException.class, () -> present.flatMap(s -> null), "flatMap callback must return Optional");
    }

    private static void manifest() throws Exception {
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        List<AcceptedSurvey> source = registry.snapshot();
        var preferred = SurveyOptionalReview.choose(registry, "SUR-1602", "SUR-1601", SurveyFilters.minImages(10));
        check(preferred.map(AcceptedSurvey::getId).orElseThrow().equals("SUR-1602"), "manifest preferred choice");
        var fallback = SurveyOptionalReview.choose(registry, "SUR-1602", "SUR-1601", SurveyFilters.minImages(15));
        check(fallback.map(AcceptedSurvey::getId).orElseThrow().equals("SUR-1601"), "manifest fallback choice");
        check(SurveyOptionalReview.choose(registry, "SUR-1602", "SUR-1601", SurveyFilters.minImages(21)).isEmpty(), "manifest no eligible selection");
        var first = SurveyStreamReview.firstMatchingId(source, SurveyFilters.minImages(15))
                .flatMap(id -> SurveyOptionalReview.lookup(registry, id));
        check(first.map(AcceptedSurvey::getId).orElseThrow().equals("SUR-1601"), "stream ID flatMaps to survey");
        check(SurveyStreamReview.firstMatchingId(source, SurveyFilters.minImages(21))
                .flatMap(id -> SurveyOptionalReview.lookup(registry, id)).isEmpty(), "empty stream selection remains empty");
        check(registry.snapshot().equals(source) && registry.size() == 4, "manifest registry unchanged");
    }

    public static void main(String[] args) throws Exception {
        lookup(); selection(); validation(); composition(); manifest();
        System.out.println(passed + " checks passed");
    }
}
