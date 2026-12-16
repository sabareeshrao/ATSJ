package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.OptionalDouble;
import java.util.OptionalInt;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class SurveyNumericReviewTest {
    private static int passed;
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }
    private static AcceptedSurvey survey(String id, int count, long bytes) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, bytes, 0, 0));
    }
    private static void invalid(Runnable call, String code) {
        try {
            call.run();
            throw new AssertionError("Expected " + code);
        } catch (IllegalArgumentException e) {
            check(code.equals(e.getMessage()), code);
        }
    }
    private static boolean close(OptionalDouble value, double expected) {
        return value.isPresent() && Math.abs(value.getAsDouble() - expected) < 1e-10;
    }

    public static void main(String[] args) throws Exception {
        AcceptedSurvey a = survey("A", 2, 20L);
        AcceptedSurvey b = survey("B", 8, 160L);
        List<AcceptedSurvey> source = new ArrayList<>(List.of(a, b));
        List<String> visited = new ArrayList<>();
        SurveyNumericSummary all = SurveyNumericReview.summarize(source, s -> {
            visited.add(s.getId());
            return true;
        });
        check(all.getSurveys() == 2L, "record count not image count");
        check(all.getImages() == 10L, "exact image total");
        check(all.getBytes() == 180L, "exact byte total");
        check(all.getMinimumImages().equals(OptionalInt.of(2)), "minimum image count");
        check(all.getMaximumImages().equals(OptionalInt.of(8)), "maximum image count");
        check(close(all.getAverageImages(), 5.0), "average images per survey");
        check(close(all.getMeanSurveyBytesPerImage(), 15.0), "unweighted mean per-survey ratio");
        check(close(all.getWeightedBytesPerImage(), 18.0), "weighted mean bytes per image");
        check(visited.equals(List.of("A", "B")), "predicate applied once per record in encounter order");
        check(source.equals(List.of(a, b)), "source unchanged");
        source.clear();
        check(all.getSurveys() == 2L && all.getBytes() == 180L, "summary survives source changes");
        SurveyNumericSummary one = SurveyNumericReview.summarize(List.of(a, b), SurveyFilters.minImages(8));
        check(one.getSurveys() == 1L && one.getImages() == 8L && one.getBytes() == 160L, "filter before reductions");
        check(one.getMinimumImages().equals(OptionalInt.of(8)) && one.getMaximumImages().equals(OptionalInt.of(8)), "one match extrema");
        check(close(one.getAverageImages(), 8.0), "single record average");
        SurveyNumericSummary repeated = SurveyNumericReview.summarize(List.of(a, a, b), s -> true);
        check(repeated.getSurveys() == 3L && repeated.getImages() == 12L && repeated.getBytes() == 200L, "duplicate occurrences counted");
        Predicate<Object> wider = o -> true;
        check(SurveyNumericReview.summarize(List.of(a), wider).getSurveys() == 1L, "consumer variance");

        SurveyNumericSummary none = SurveyNumericReview.summarize(List.of(a, b), s -> false);
        check(none.getSurveys() == 0L && none.getImages() == 0L && none.getBytes() == 0L, "zero identities for no matches");
        check(none.getMinimumImages().isEmpty() && none.getMaximumImages().isEmpty(), "empty extrema not zero");
        check(none.getAverageImages().isEmpty() && none.getMeanSurveyBytesPerImage().isEmpty()
                && none.getWeightedBytesPerImage().isEmpty(), "empty averages not fabricated");
        check(SurveyNumericReview.summarize(List.of(), s -> true).getSurveys() == 0L, "empty input");
        SurveyNumericSummary zero = SurveyNumericReview.summarize(List.of(survey("ZERO", 1, 0L)), s -> true);
        check(zero.getBytes() == 0L && close(zero.getWeightedBytesPerImage(), 0.0), "valid zero bytes differs from absence");

        AcceptedSurvey huge = survey("BIG", Integer.MAX_VALUE, Long.MAX_VALUE);
        AcceptedSurvey plus = survey("PLUS", 1, 0L);
        SurveyNumericSummary large = SurveyNumericReview.summarize(List.of(huge, plus), s -> true);
        check(large.getImages() == 2147483648L, "widen image counts before addition");
        check(large.getBytes() == Long.MAX_VALUE, "exact long upper boundary");
        check(large.getMaximumImages().equals(OptionalInt.of(Integer.MAX_VALUE)), "int maximum remains representable");
        check(close(large.getAverageImages(), 1073741824.0), "primitive average over widened sum");
        try {
            SurveyNumericReview.summarize(List.of(huge, survey("OVER", 1, 1L)), s -> true);
            throw new AssertionError("Expected long overflow");
        } catch (ArithmeticException e) {
            check(true, "long byte overflow rejected");
        }
        invalid(() -> SurveyNumericReview.summarize(null, s -> true), "MISSING_NUMERIC_SOURCE");
        invalid(() -> SurveyNumericReview.summarize(List.of(a), null), "MISSING_NUMERIC_RULE");
        visited.clear();
        try {
            SurveyNumericReview.summarize(Arrays.asList(a, null), s -> { visited.add(s.getId()); return true; });
            throw new AssertionError("Expected null element");
        } catch (NullPointerException e) {
            check(visited.isEmpty(), "null entry rejected before predicate");
        }
        IllegalStateException cause = new IllegalStateException("CALLBACK_FAILED");
        try {
            SurveyNumericReview.summarize(List.of(a), s -> { throw cause; });
            throw new AssertionError("Expected callback exception");
        } catch (IllegalStateException e) {
            check(e == cause, "callback exception propagated");
        }
        check(Arrays.stream(new int[]{Integer.MAX_VALUE, 1}).sum() == Integer.MIN_VALUE, "int sum wrap demonstration");
        check(Arrays.stream(new long[]{Long.MAX_VALUE, 1L}).sum() == Long.MIN_VALUE, "long sum wrap demonstration");
        check(List.of(3, 1, 4, 2, 5).stream().mapToLong(Integer::longValue).reduce(0L, Math::addExact) == 15L, "practice exact whole sum");
        check(List.of(3, 1, 4, 2, 5).stream().filter(n -> n % 2 != 0).mapToLong(Integer::longValue).sum() == 9L, "practice odd sum");
        check(List.of(3, 1, 4, 2, 5).stream().filter(n -> n % 2 == 0).mapToLong(Integer::longValue).sum() == 6L, "practice even sum");
        check(List.of(3, 1, 4, 2, 5).stream().filter(n -> n % 2 != 0).mapToLong(n -> (long) n * n).reduce(0L, Math::addExact) == 35L, "practice odd square sum");

        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        List<AcceptedSurvey> before = registry.snapshot();
        SurveyNumericSummary actual = SurveyNumericReview.summarize(before, s -> true);
        check(actual.getSurveys() == 4L && actual.getImages() == 37L && actual.getBytes() == 370L, "actual full manifest totals");
        SurveyNumericSummary filtered = SurveyNumericReview.summarize(before, SurveyFilters.minImages(4).and(SurveyFilters.minBytes(100L)));
        check(filtered.getSurveys() == 2L && filtered.getImages() == 30L && filtered.getBytes() == 300L, "actual selected totals");
        check(filtered.getMinimumImages().equals(OptionalInt.of(10)) && filtered.getMaximumImages().equals(OptionalInt.of(20)) && close(filtered.getAverageImages(), 15.0), "actual selected extrema and average");
        check(close(filtered.getWeightedBytesPerImage(), 10.0) && close(filtered.getMeanSurveyBytesPerImage(), 10.0), "actual byte averages");
        check(before.equals(registry.snapshot()) && registry.size() == 4 && new SurveyInventoryReport(registry).totalImages() == 37L, "actual registry and old report unchanged");
        System.out.println(passed + " checks passed");
    }
}
