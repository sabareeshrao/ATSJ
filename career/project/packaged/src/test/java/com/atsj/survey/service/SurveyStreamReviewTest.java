package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.util.FilteredViews;
import com.atsj.survey.util.OrderedViews;
import com.atsj.survey.util.Page;

public final class SurveyStreamReviewTest {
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
        AcceptedSurvey low = survey("L", 3, 30);
        AcceptedSurvey a = survey("A", 10, 100);
        AcceptedSurvey b = survey("B", 20, 200);
        AcceptedSurvey c = survey("C", 10, 400);
        List<AcceptedSurvey> source = new ArrayList<>(List.of(a, low, b, c, a));
        Predicate<AcceptedSurvey> rule = SurveyFilters.minImages(4);
        List<AcceptedSurvey> ranked = SurveyStreamReview.rankedMatches(source, rule, SurveyOrders.BY_IMAGES_DESC);
        check(ranked.equals(List.of(b, a, a, c)), "global filter-sort and duplicate preservation");
        check(ranked.equals(OrderedViews.sorted(FilteredViews.matching(source, rule), SurveyOrders.BY_IMAGES_DESC)), "stream and loop parity");
        check(source.equals(List.of(a, low, b, c, a)), "source unchanged");
        try {
            ranked.clear();
            throw new AssertionError("Expected unmodifiable result");
        } catch (UnsupportedOperationException e) {
            check(true, "unmodifiable stream list");
        }
        source.set(0, low);
        check(ranked.equals(List.of(b, a, a, c)), "result unaffected by later source replacement");
        source.set(0, a);
        check(SurveyStreamReview.topIds(source, rule, SurveyOrders.BY_IMAGES_DESC, 2).equals(List.of("B", "A")), "sort before limit and map ID");
        check(SurveyStreamReview.topIds(source, rule, SurveyOrders.BY_IMAGES_DESC, 0).isEmpty(), "zero preview limit");
        check(SurveyStreamReview.topIds(source, rule, SurveyOrders.BY_IMAGES_DESC, 99).equals(List.of("B", "A", "A", "C")), "oversized preview retains all matches");
        check(SurveyStreamReview.topIds(source, rule, SurveyOrders.BY_BYTES_DESC, 1).equals(List.of("C")), "alternate byte ranking");
        Comparator<Object> tied = (left, right) -> 0;
        Predicate<Object> all = value -> true;
        check(SurveyStreamReview.rankedMatches(source, all, tied).equals(source), "consumer variance and stable equal keys");
        check(SurveyStreamReview.rankedMatches(List.of(), rule, SurveyOrders.BY_IMAGES_DESC).isEmpty(), "empty ranked source");
        check(SurveyStreamReview.topIds(source, SurveyFilters.minImages(100), SurveyOrders.BY_IMAGES_DESC, 3).isEmpty(), "empty preview");
        check(SurveyStreamReview.firstMatchingId(source, rule).equals(Optional.of("A")), "first encounter not highest ranked");
        check(SurveyStreamReview.firstMatchingId(source, SurveyFilters.minImages(100)).isEmpty(), "no match Optional empty");
        check(SurveyStreamReview.firstMatchingId(List.of(), rule).orElse("<none>").equals("<none>"), "empty source fallback");
        List<String> visited = new ArrayList<>();
        Optional<String> first = SurveyStreamReview.firstMatchingId(List.of(low, a, b), s -> {
            visited.add(s.getId());
            return rule.test(s);
        });
        check(first.equals(Optional.of("A")) && visited.equals(List.of("L", "A")), "findFirst short-circuits before later element");
        check(SurveyStreamReview.firstMatchingId(source, rule).equals(SurveyStreamReview.firstMatchingId(source, rule)), "independent fresh pipelines");

        invalid(() -> SurveyStreamReview.rankedMatches(null, rule, SurveyOrders.BY_IMAGES_DESC), "MISSING_STREAM_SOURCE");
        invalid(() -> SurveyStreamReview.rankedMatches(source, null, SurveyOrders.BY_IMAGES_DESC), "MISSING_STREAM_RULE");
        invalid(() -> SurveyStreamReview.rankedMatches(source, rule, null), "MISSING_STREAM_ORDER");
        invalid(() -> SurveyStreamReview.topIds(source, rule, SurveyOrders.BY_IMAGES_DESC, -1), "NEGATIVE_STREAM_LIMIT");
        visited.clear();
        try {
            SurveyStreamReview.firstMatchingId(Arrays.asList(a, null), s -> {
                visited.add(s.getId());
                return true;
            });
            throw new AssertionError("Expected null element");
        } catch (NullPointerException e) {
            check(visited.isEmpty(), "snapshot rejects null before short circuit");
        }
        IllegalStateException cause = new IllegalStateException("CALLBACK_FAILED");
        try {
            SurveyStreamReview.rankedMatches(source, s -> { throw cause; }, SurveyOrders.BY_IMAGES_DESC);
            throw new AssertionError("Expected callback failure");
        } catch (IllegalStateException e) {
            check(e == cause, "callback failure propagates");
        }
        List<Integer> numbers = List.of(3, 1, 4, 2, 5);
        check(numbers.stream().filter(n -> n % 2 == 0).map(n -> n * 2).toList().equals(List.of(8, 4)), "filter even then double");
        check(numbers.stream().sorted().toList().equals(List.of(1, 2, 3, 4, 5)), "natural ascending stream sort");
        check(numbers.stream().sorted(Comparator.reverseOrder()).limit(3).toList().equals(List.of(5, 4, 3)), "descending top three");

        SurveyRegistry store = new SurveyRegistry();
        new ManifestImporter(store).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        List<AcceptedSurvey> original = store.snapshot();
        Predicate<AcceptedSurvey> both = rule.and(SurveyFilters.minBytes(100L));
        List<AcceptedSurvey> realRanked = SurveyStreamReview.rankedMatches(original, both, SurveyOrders.BY_IMAGES_DESC);
        check(realRanked.equals(OrderedViews.sorted(FilteredViews.matching(original, both), SurveyOrders.BY_IMAGES_DESC)), "actual manifest loop parity");
        Page<AcceptedSurvey> page = Page.from(realRanked, 0, 1);
        check(page.getItems().get(0).getId().equals("SUR-1601") && page.getTotal() == 2 && page.hasNext(), "actual ranked page total");
        Page<AcceptedSurvey> rest = Page.from(realRanked, page.getNextOffset(), 1);
        check(rest.getItems().get(0).getId().equals("SUR-1602") && !rest.hasNext(), "actual second page");
        check(SurveyStreamReview.topIds(original, both, SurveyOrders.BY_IMAGES_DESC, 1).equals(List.of("SUR-1601")), "actual top ID projection");
        check(SurveyStreamReview.firstMatchingId(original, both).equals(Optional.of("SUR-1602")), "actual first matching ID");
        check(SurveyStreamReview.topIds(original, SurveyFilters.idStartsWith("SUR-తెల"), SurveyOrders.BY_IMAGES_DESC, 2).equals(List.of("SUR-తెలుగు")), "actual Unicode ID projection");
        check(Page.from(SurveyStreamReview.rankedMatches(original, SurveyFilters.minImages(100), SurveyOrders.BY_IMAGES_DESC), 0, 1).getTotal() == 0, "actual empty ranked page");
        check(original.equals(store.snapshot()) && store.size() == 4 && new SurveyInventoryReport(store).totalImages() == 37L, "registry unchanged");
        System.out.println(passed + " checks passed");
    }
}
