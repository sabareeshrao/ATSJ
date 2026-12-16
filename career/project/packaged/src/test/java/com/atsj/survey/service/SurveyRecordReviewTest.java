package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class SurveyRecordReviewTest {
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
    private static AcceptedSurvey survey(String id, int count, long bytes) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, bytes, 0, 0));
    }

    private static void valueContracts() {
        SurveyReviewValue a = new SurveyReviewValue("A", 5, 50);
        SurveyReviewValue equal = new SurveyReviewValue("A", 5, 50);
        check(a.id().equals("A") && a.images() == 5 && a.bytes() == 50, "record component accessors");
        check(a != equal && a.equals(equal) && equal.equals(a), "distinct references with equal record values");
        check(a.hashCode() == equal.hashCode(), "equal records have equal hash");
        check(!a.equals(new SurveyReviewValue("a", 5, 50)), "ID participates in value equality");
        check(!a.equals(new SurveyReviewValue("A", 6, 50)), "images participate in value equality");
        check(!a.equals(new SurveyReviewValue("A", 5, 51)), "bytes participate in value equality");
        check(new HashSet<>(List.of(a, equal)).size() == 1, "equal values deduplicate in hash set");
        check(a.toString().equals("SurveyReviewValue[id=A, images=5, bytes=50]"), "generated display names and values");
        check(a.equals(SurveyReviewValue.from(survey("A", 5, 50))), "domain projection matches direct value");
        check(a.equals(SurveyReviewValue.from(AcceptedSurvey.from(new SurveyRecord("A", 5, 50, 10, 20)))), "projection equality deliberately excludes coordinates");
        check(new SurveyReviewValue("A", 1, 0).bytes() == 0, "zero bytes are permitted");
        fails(IllegalArgumentException.class, () -> new SurveyReviewValue(null, 5, 50), "null ID rejected");
        fails(IllegalArgumentException.class, () -> new SurveyReviewValue(" ", 5, 50), "blank ID rejected");
        fails(IllegalArgumentException.class, () -> new SurveyReviewValue("A", 0, 50), "zero images rejected");
        fails(IllegalArgumentException.class, () -> new SurveyReviewValue("A", -1, 50), "negative images rejected");
        fails(IllegalArgumentException.class, () -> new SurveyReviewValue("A", 5, -1), "negative bytes rejected");
        fails(IllegalArgumentException.class, () -> SurveyReviewValue.from(null), "null domain projection rejected");
    }

    private static void reportOwnership() {
        SurveyReviewValue a = new SurveyReviewValue("A", 5, 50), b = new SurveyReviewValue("B", 2, 20);
        List<SurveyReviewValue> input = new ArrayList<>(List.of(a, b));
        SurveyReviewReport report = new SurveyReviewReport(input);
        int stableHash = report.hashCode();
        input.set(0, b); input.clear();
        check(report.matches().equals(List.of(a, b)), "constructor copies mutable input");
        check(report.ids().equals(List.of("A", "B")), "ID projection retains order");
        check(report.size() == 2 && report.first().orElseThrow().equals(a), "size and first value");
        check(report.hashCode() == stableHash, "record hash remains stable after source mutation");
        check(report.equals(new SurveyReviewReport(List.of(a, b))), "report equality follows ordered component list");
        check(!report.equals(new SurveyReviewReport(List.of(b, a))), "reversed order is a different report");
        fails(UnsupportedOperationException.class, () -> report.matches().add(a), "record list accessor immutable");
        fails(UnsupportedOperationException.class, () -> report.ids().set(0, "changed"), "derived ID list immutable");
        fails(NullPointerException.class, () -> new SurveyReviewReport(null), "null component list rejected");
        fails(NullPointerException.class, () -> new SurveyReviewReport(Arrays.asList(a, null)), "null element rejected");
        SurveyReviewReport empty = new SurveyReviewReport(List.of());
        check(empty.size() == 0 && empty.ids().isEmpty(), "empty report is valid");
        check(empty.first().isEmpty(), "empty report has no first value");
    }

    private static void integrations() {
        SurveyRegistry store = new SurveyRegistry();
        store.register(survey("A", 5, 50)); store.register(survey("B", 10, 100));
        store.register(survey("C", 10, 120));
        List<AcceptedSurvey> original = store.snapshot();
        check(SurveyRecordReview.choose(store, "A", "B", SurveyFilters.minImages(5)).orElseThrow().id().equals("A"), "eligible preferred mapped");
        check(SurveyRecordReview.choose(store, "A", "B", SurveyFilters.minImages(10)).orElseThrow().id().equals("B"), "fallback mapped");
        check(SurveyRecordReview.choose(store, "missing", "B", SurveyFilters.minImages(11)).isEmpty(), "empty selection preserved");
        fails(IllegalArgumentException.class, () -> SurveyRecordReview.choose(store, "A", "", s -> true), "invalid fallback still fails");
        fails(IllegalStateException.class, () -> SurveyRecordReview.choose(store, "A", "B", s -> { throw new IllegalStateException("RULE"); }), "rule failure does not become absence");
        SurveyReviewReport ranked = SurveyRecordReview.ranked(original, SurveyFilters.minImages(5), SurveyOrders.BY_IMAGES_DESC);
        check(ranked.ids().equals(List.of("B", "C", "A")), "ranking preserves existing deterministic ties");
        check(ranked.matches().equals(SurveyStreamReview.rankedMatches(original, SurveyFilters.minImages(5), SurveyOrders.BY_IMAGES_DESC).stream().map(SurveyReviewValue::from).toList()), "projection parity with existing ranking");
        check(original.equals(store.snapshot()), "review reads do not write registry");
        store.update(survey("B", 12, 144));
        check(ranked.first().orElseThrow().images() == 10, "old report remains stable after actual registry update");
        check(SurveyRecordReview.choose(store, "B", "A", s -> true).orElseThrow().images() == 12, "fresh selection sees explicit registry update");
        check(SurveyRecordReview.ranked(original, SurveyFilters.minImages(100), SurveyOrders.BY_IMAGES_DESC).first().isEmpty(), "no matches returns empty report");
        fails(IllegalArgumentException.class, () -> SurveyRecordReview.ranked(null, s -> true, SurveyOrders.BY_IMAGES_DESC), "null source rejected by existing stream contract");
        fails(IllegalArgumentException.class, () -> SurveyRecordReview.ranked(original, null, SurveyOrders.BY_IMAGES_DESC), "null rule rejected by existing stream contract");
        fails(IllegalArgumentException.class, () -> SurveyRecordReview.ranked(original, s -> true, null), "null order rejected by existing stream contract");
    }

    private static void manifestParity() throws Exception {
        SurveyRegistry store = new SurveyRegistry();
        new ManifestImporter(store).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        List<AcceptedSurvey> before = store.snapshot();
        Optional<SurveyReviewValue> selected = SurveyRecordReview.choose(store, "SUR-1602", "SUR-1601", SurveyFilters.minImages(10));
        check(selected.orElseThrow().equals(new SurveyReviewValue("SUR-1602", 10, 100)), "mixed manifest preferred typed value");
        check(SurveyRecordReview.choose(store, "SUR-1602", "SUR-1601", SurveyFilters.minImages(15)).orElseThrow().id().equals("SUR-1601"), "mixed manifest fallback typed value");
        check(SurveyRecordReview.ranked(before, SurveyFilters.minImages(10), SurveyOrders.BY_IMAGES_DESC).ids().equals(List.of("SUR-1601", "SUR-1602")), "mixed manifest ranked IDs");
        check(SurveyRecordReview.ranked(before, SurveyFilters.minImages(21), SurveyOrders.BY_IMAGES_DESC).size() == 0, "mixed manifest empty report");
        check(before.equals(store.snapshot()), "real manifest registry unchanged");
    }

    public static void main(String[] args) throws Exception {
        valueContracts(); reportOwnership(); integrations(); manifestParity();
        System.out.println(passed + " checks passed");
    }
}
