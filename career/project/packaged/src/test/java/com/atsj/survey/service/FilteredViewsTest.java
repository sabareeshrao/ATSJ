package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.util.FilteredViews;
import com.atsj.survey.util.OrderedViews;
import com.atsj.survey.util.Page;

public final class FilteredViewsTest {
    private static int passed;
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }

    private static void invalid(Runnable call, String code) {
        try {
            call.run();
            throw new AssertionError("Expected " + code);
        } catch (IllegalArgumentException e) {
            check(code.equals(e.getMessage()), code);
        }
    }

    private static AcceptedSurvey survey(String id, int count, long bytes) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, bytes, 0, 0));
    }

    public static void main(String[] args) throws Exception {
        List<String> input = new ArrayList<>(List.of("bb", "a", "aa", "a"));
        Predicate<CharSequence> startsA = text -> text.charAt(0) == 'a';
        List<String> matches = FilteredViews.matching(input, startsA);
        check(matches.equals(List.of("a", "aa", "a")), "consumer predicate, encounter order and duplicates");
        check(input.equals(List.of("bb", "a", "aa", "a")), "source unchanged");
        input.set(1, "changed");
        check(matches.equals(List.of("a", "aa", "a")), "shallow snapshot independent of source edit");
        try {
            matches.add("x");
            throw new AssertionError("Expected immutable result");
        } catch (UnsupportedOperationException e) {
            check(true, "immutable result");
        }
        check(FilteredViews.matching(List.<String>of(), s -> true).isEmpty(), "empty source");
        check(FilteredViews.matching(input, s -> false).isEmpty(), "none match");
        check(FilteredViews.matching(input, s -> true).equals(input), "all match");
        invalid(() -> FilteredViews.matching(null, (String s) -> true), "MISSING_FILTER_SOURCE");
        invalid(() -> FilteredViews.matching(input, null), "MISSING_FILTER_RULE");
        List<String> seen = new ArrayList<>();
        try {
            FilteredViews.matching(Arrays.asList("a", null), s -> { seen.add(s); return true; });
            throw new AssertionError("Expected null element rejection");
        } catch (NullPointerException e) {
            check(seen.isEmpty(), "null element rejected before callbacks");
        }
        FilteredViews.matching(input, s -> { seen.add(s); return false; });
        check(seen.equals(input), "rule evaluated once per item in encounter order");
        IllegalStateException failure = new IllegalStateException("CALLBACK_FAILED");
        try {
            FilteredViews.matching(input, s -> { throw failure; });
            throw new AssertionError("Expected callback failure");
        } catch (IllegalStateException e) {
            check(e == failure, "callback failure propagates");
        }

        Predicate<String> lambda = s -> s.length() >= 2;
        Predicate<String> anonymous = new Predicate<>() {
            @Override public boolean test(String s) { return s.length() >= 2; }
        };
        check(FilteredViews.matching(input, lambda).equals(FilteredViews.matching(input, anonymous)), "lambda and anonymous class same result");
        Comparable<Integer> compareFive = other -> Integer.compare(5, other);
        check(compareFive.compareTo(5) == 0 && compareFive.compareTo(4) > 0, "Comparable is also a functional interface");

        AcceptedSurvey low = survey("SUR-L", 3, 200);
        AcceptedSurvey edge = survey("SUR-E", 4, 100);
        AcceptedSurvey high = survey("SUR-తెలుగు", 20, 99);
        Predicate<AcceptedSurvey> enoughImages = SurveyFilters.minImages(4);
        Predicate<AcceptedSurvey> enoughBytes = SurveyFilters.minBytes(100L);
        check(!enoughImages.test(low) && enoughImages.test(edge) && enoughImages.test(high), "inclusive image minimum");
        check(enoughBytes.test(low) && enoughBytes.test(edge) && !enoughBytes.test(high), "inclusive byte minimum");
        check(SurveyFilters.minImages(0).test(low) && SurveyFilters.minBytes(0).test(edge), "zero minima valid");
        check(SurveyFilters.minBytes(Long.MAX_VALUE).test(survey("MAX", 1, Long.MAX_VALUE)), "long boundary");
        invalid(() -> SurveyFilters.minImages(-1), "NEGATIVE_IMAGE_MINIMUM");
        invalid(() -> SurveyFilters.minBytes(-1L), "NEGATIVE_BYTE_MINIMUM");
        invalid(() -> SurveyFilters.idStartsWith(null), "EMPTY_ID_PREFIX");
        invalid(() -> SurveyFilters.idStartsWith(""), "EMPTY_ID_PREFIX");
        check(SurveyFilters.idStartsWith("SUR-తెల").test(high) && !SurveyFilters.idStartsWith("sur-").test(high), "exact UTF-8 case-sensitive prefix");

        List<AcceptedSurvey> sample = List.of(low, edge, high);
        check(FilteredViews.matching(sample, enoughImages.and(enoughBytes)).equals(List.of(edge)), "AND requires both rules");
        check(FilteredViews.matching(sample, enoughImages.or(enoughBytes)).equals(sample), "OR admits either rule");
        check(FilteredViews.matching(sample, enoughImages.and(enoughBytes).negate()).equals(List.of(low, high)), "NOT complements composite");
        int[] calls = {0};
        Predicate<AcceptedSurvey> observed = s -> { calls[0]++; return true; };
        check(!enoughImages.and(observed).test(low) && calls[0] == 0, "AND skips right on false");
        check(enoughImages.or(observed).test(edge) && calls[0] == 0, "OR skips right on true");
        check(enoughImages.and(observed).test(edge) && calls[0] == 1, "AND evaluates right on true");
        check(enoughImages.or(observed).test(low) && calls[0] == 2, "OR evaluates right on false");
        int selected = 4;
        Predicate<AcceptedSurvey> captured = SurveyFilters.minImages(selected);
        selected = 10;
        check(captured.test(edge) && !captured.test(low) && selected == 10, "factory captures original parameter value");

        SurveyRegistry store = new SurveyRegistry();
        new ManifestImporter(store).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        List<AcceptedSurvey> original = store.snapshot();
        List<AcceptedSurvey> filtered = FilteredViews.matching(original, enoughImages.and(enoughBytes));
        check(filtered.size() == 2 && "SUR-1602".equals(filtered.get(0).getId()), "actual manifest preserves matching encounter order");
        List<AcceptedSurvey> ranked = OrderedViews.sorted(filtered, SurveyOrders.BY_IMAGES_DESC);
        Page<AcceptedSurvey> first = Page.from(ranked, 0, 1);
        Page<AcceptedSurvey> second = Page.from(ranked, first.getNextOffset(), 1);
        check("SUR-1601".equals(first.getItems().get(0).getId()) && first.getTotal() == 2 && first.hasNext(), "filter then sort then paginate");
        check("SUR-1602".equals(second.getItems().get(0).getId()) && !second.hasNext(), "second page exhausts matching total");
        Page<AcceptedSurvey> empty = Page.from(FilteredViews.matching(original, SurveyFilters.minImages(100)), 0, 1);
        check(empty.getTotal() == 0 && empty.getItems().isEmpty() && !empty.hasNext(), "empty filtered page");
        check(store.snapshot().equals(original) && store.size() == 4 && new SurveyInventoryReport(store).totalImages() == 37L, "registry unchanged");
        System.out.println(passed + " checks passed");
    }
}
