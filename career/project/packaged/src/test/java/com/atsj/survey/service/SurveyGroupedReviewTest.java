package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.function.Predicate;
import java.util.stream.Collectors;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class SurveyGroupedReviewTest {
    private static int passed;

    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }

    private static AcceptedSurvey survey(String id, int count, long bytes) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, bytes, 0, 0));
    }

    private static boolean totals(SurveyNumericSummary s, long surveys, long images, long bytes) {
        return s != null && s.getSurveys() == surveys && s.getImages() == images && s.getBytes() == bytes;
    }

    private static void fails(Class<? extends RuntimeException> type, Runnable task, String label) {
        try {
            task.run();
            throw new AssertionError("Expected " + type.getSimpleName());
        } catch (RuntimeException e) {
            check(type.isInstance(e), label);
        }
    }

    private static void grouping() {
        AcceptedSurvey a = survey("A", 2, 20L), b = survey("B", 8, 160L);
        AcceptedSurvey c = survey("C", 10, 300L), d = survey("D", 20, 800L);
        check(SurveyImageBand.classify(survey("NINE", 9, 0)) == SurveyImageBand.SMALL, "9 is small");
        check(SurveyImageBand.classify(c) == SurveyImageBand.MEDIUM, "10 is medium");
        check(SurveyImageBand.classify(survey("NINETEEN", 19, 0)) == SurveyImageBand.MEDIUM, "19 is medium");
        check(SurveyImageBand.classify(d) == SurveyImageBand.LARGE, "20 is large");
        List<AcceptedSurvey> source = new ArrayList<>(List.of(d, b, a, c));
        List<String> visited = new ArrayList<>();
        Map<SurveyImageBand, SurveyNumericSummary> groups = SurveyGroupedReview.byBand(source, s -> {
            visited.add(s.getId()); return true;
        });
        check(List.copyOf(groups.keySet()).equals(List.of(SurveyImageBand.SMALL, SurveyImageBand.MEDIUM, SurveyImageBand.LARGE)), "enum declaration order not encounter order");
        check(totals(groups.get(SurveyImageBand.SMALL), 2, 10, 180), "small totals");
        check(totals(groups.get(SurveyImageBand.MEDIUM), 1, 10, 300), "medium totals");
        check(totals(groups.get(SurveyImageBand.LARGE), 1, 20, 800), "large totals");
        check(groups.get(SurveyImageBand.SMALL).getMeanSurveyBytesPerImage().orElseThrow() == 15.0, "group unweighted ratio");
        check(groups.get(SurveyImageBand.SMALL).getWeightedBytesPerImage().orElseThrow() == 18.0, "group weighted ratio");
        check(visited.equals(List.of("D", "B", "A", "C")), "one filter visit per occurrence");
        check(source.equals(List.of(d, b, a, c)), "source unchanged");
        source.clear();
        check(totals(groups.get(SurveyImageBand.SMALL), 2, 10, 180), "summary independent of later source change");
        fails(UnsupportedOperationException.class, groups::clear, "group result immutable");
        check(SurveyGroupedReview.byBand(List.of(a, b), s -> false).isEmpty(), "no matching groups");
        check(SurveyGroupedReview.byBand(List.of(), s -> true).isEmpty(), "empty source has no bands");
        check(SurveyGroupedReview.byBand(List.of(a, c, d), SurveyFilters.minImages(10)).keySet().equals(java.util.Set.of(SurveyImageBand.MEDIUM, SurveyImageBand.LARGE)), "missing small key after filtering");
        check(totals(SurveyGroupedReview.byBand(List.of(a, a, b), s -> true).get(SurveyImageBand.SMALL), 3, 12, 200), "duplicate occurrences retained");
    }

    private static void partitioning() {
        AcceptedSurvey a = survey("A", 9, 90), b = survey("B", 10, 100);
        List<String> visited = new ArrayList<>();
        var parts = SurveyGroupedReview.partition(List.of(b, a), s -> {
            visited.add(s.getId()); return s.getCount() >= 10;
        });
        check(List.copyOf(parts.keySet()).equals(List.of(false, true)), "both keys in explicit order");
        check(totals(parts.get(false), 1, 9, 90), "false retains rejected records");
        check(totals(parts.get(true), 1, 10, 100), "true retains matching records");
        check(visited.equals(List.of("B", "A")), "partition predicate once per occurrence");
        fails(UnsupportedOperationException.class, () -> parts.remove(true), "partition immutable");
        var empty = SurveyGroupedReview.partition(List.of(), s -> true);
        check(empty.size() == 2 && totals(empty.get(false), 0, 0, 0) && totals(empty.get(true), 0, 0, 0), "empty partition has both zero summaries");
        check(empty.get(false).getMinimumImages().isEmpty() && empty.get(true).getWeightedBytesPerImage().isEmpty(), "empty partition optional metrics absent");
        var all = SurveyGroupedReview.partition(List.of(a, b), s -> true);
        check(totals(all.get(false), 0, 0, 0) && totals(all.get(true), 2, 19, 190), "all match still has false key");
        var none = SurveyGroupedReview.partition(List.of(a, b), s -> false);
        check(totals(none.get(false), 2, 19, 190) && totals(none.get(true), 0, 0, 0), "none match still has true key");
        Predicate<Object> wide = o -> true;
        check(totals(SurveyGroupedReview.partition(List.of(a), wide).get(true), 1, 9, 90), "predicate supertype accepted");
    }

    private static void boundaries() {
        AcceptedSurvey max = survey("MAX", 1, Long.MAX_VALUE), one = survey("ONE", 2, 1L);
        fails(ArithmeticException.class, () -> SurveyGroupedReview.byBand(List.of(max, one), s -> true), "overflow within band rejected");
        fails(ArithmeticException.class, () -> SurveyGroupedReview.partition(List.of(max, one), s -> true), "overflow within partition rejected");
        AcceptedSurvey far = survey("FAR", 20, 1L);
        var split = SurveyGroupedReview.byBand(List.of(max, far), s -> true);
        check(totals(split.get(SurveyImageBand.SMALL), 1, 1, Long.MAX_VALUE) && totals(split.get(SurveyImageBand.LARGE), 1, 20, 1), "separate representable groups even when global byte total overflows");
        fails(IllegalArgumentException.class, () -> SurveyGroupedReview.byBand(null, s -> true), "null grouping source rejected");
        fails(IllegalArgumentException.class, () -> SurveyGroupedReview.partition(List.of(max), null), "null partition predicate rejected");
        List<String> visited = new ArrayList<>();
        fails(NullPointerException.class, () -> SurveyGroupedReview.byBand(Arrays.asList(max, null), s -> { visited.add(s.getId()); return true; }), "null entry rejected");
        check(visited.isEmpty(), "no callback before snapshot validation");
        IllegalStateException cause = new IllegalStateException("RULE_FAILED");
        try {
            SurveyGroupedReview.partition(List.of(max), s -> { throw cause; });
            throw new AssertionError("Expected callback failure");
        } catch (IllegalStateException e) {
            check(e == cause, "partition callback exception propagated");
        }
        var words = List.of("A", "BB", "CC", "DDD");
        fails(IllegalStateException.class, () -> words.stream().collect(Collectors.toMap(String::length, s -> s)), "toMap rejects colliding keys");
        check(words.stream().collect(Collectors.groupingBy(String::length)).equals(Map.of(1, List.of("A"), 2, List.of("BB", "CC"), 3, List.of("DDD"))), "group words by length without dropping values");
        check(words.stream().collect(Collectors.groupingBy(String::length, Collectors.counting())).get(2) == 2L, "downstream counting counts elements in each key");
    }

    private static void manifest() throws Exception {
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        List<AcceptedSurvey> source = registry.snapshot();
        var groups = SurveyGroupedReview.byBand(source, s -> true);
        check(totals(groups.get(SurveyImageBand.SMALL), 2, 7, 70), "manifest small");
        check(totals(groups.get(SurveyImageBand.MEDIUM), 1, 10, 100), "manifest medium");
        check(totals(groups.get(SurveyImageBand.LARGE), 1, 20, 200), "manifest large");
        var parts = SurveyGroupedReview.partition(source, SurveyFilters.minImages(10));
        check(totals(parts.get(false), 2, 7, 70), "manifest below threshold");
        check(totals(parts.get(true), 2, 30, 300), "manifest at or above threshold");
        check(source.equals(registry.snapshot()) && registry.size() == 4 && new SurveyInventoryReport(registry).totalImages() == 37L, "registry and old inventory unchanged");
    }

    public static void main(String[] args) throws Exception {
        grouping();
        partitioning();
        boundaries();
        manifest();
        System.out.println(passed + " checks passed");
    }
}
