package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.util.OrderedViews;
import com.atsj.survey.util.Page;

public final class OrderedViewsTest {
    private static int passed;
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }

    private static AcceptedSurvey survey(String id, int count, long bytes) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, bytes, 0, 0));
    }

    // The subtype inherits Comparable<Rank>, not Comparable<PriorityRank>.
    private static class Rank implements Comparable<Rank> {
        private final int value;
        Rank(int value) { this.value = value; }
        @Override public int compareTo(Rank other) { return Integer.compare(value, other.value); }
    }
    private static final class PriorityRank extends Rank {
        PriorityRank(int value) { super(value); }
    }

    private static void invalid(List<String> source, Comparator<String> cmp, String code) {
        try {
            OrderedViews.sorted(source, cmp);
            throw new AssertionError("Expected " + code);
        } catch (IllegalArgumentException e) {
            check(code.equals(e.getMessage()), code);
        }
    }

    public static void main(String[] args) throws Exception {
        List<String> input = new ArrayList<>(List.of("C", "A", "B", "A"));
        List<String> natural = OrderedViews.natural(input);
        check(natural.equals(List.of("A", "A", "B", "C")), "natural comparable order and duplicates");
        check(input.equals(List.of("C", "A", "B", "A")), "original source not sorted");
        check(OrderedViews.sorted(input, Comparator.reverseOrder()).equals(List.of("C", "B", "A", "A")), "explicit comparator overrides natural order");
        check(OrderedViews.sorted(input, (a, b) -> 0).equals(input), "equal comparison preserves stable source order");
        PriorityRank low = new PriorityRank(1), high = new PriorityRank(2);
        check(OrderedViews.natural(List.of(high, low)).equals(List.of(low, high)), "inherited supertype comparable bound");
        Comparator<Number> numeric = Comparator.comparingInt(Number::intValue);
        List<Integer> values = List.of(3, 1, 2);
        check(OrderedViews.sorted(values, numeric).equals(List.of(1, 2, 3)), "supertype comparator consumes subtype values");
        check(OrderedViews.natural(List.<String>of()).isEmpty(), "empty source");
        check(OrderedViews.natural(List.of("A")).equals(List.of("A")), "single element");
        invalid(null, Comparator.naturalOrder(), "MISSING_REVIEW_SOURCE");
        invalid(List.of("A"), null, "MISSING_REVIEW_COMPARATOR");
        try {
            OrderedViews.sorted(Arrays.asList("A", null), Comparator.naturalOrder());
            throw new AssertionError("Expected null rejection");
        } catch (NullPointerException expected) {
            check(true, "null element rejected before sort");
        }
        try {
            natural.add("X");
            throw new AssertionError("Expected immutable list");
        } catch (UnsupportedOperationException expected) {
            check(natural.size() == 4, "sorted result immutable");
        }
        input.set(0, "CHANGED");
        check(natural.equals(List.of("A", "A", "B", "C")), "source mutation does not change sorted snapshot");

        AcceptedSurvey a = survey("A", 5, 1L);
        AcceptedSurvey b = survey("B", 8, Long.MAX_VALUE);
        AcceptedSurvey c = survey("C", 5, 4294967297L);
        check(OrderedViews.sorted(List.of(c, a, b), SurveyOrders.BY_IMAGES_DESC).equals(List.of(b, a, c)), "image descending and ID tie-break");
        check(SurveyOrders.BY_IMAGES_DESC.compare(a, c) < 0, "ascending ID on equal image count");
        check(OrderedViews.sorted(List.of(a, c, b), SurveyOrders.BY_BYTES_DESC).equals(List.of(b, c, a)), "large byte counts descending");
        check(SurveyOrders.BY_BYTES_DESC.compare(b, a) < 0 && SurveyOrders.BY_BYTES_DESC.compare(a, b) > 0, "large-byte sign symmetry");
        AcceptedSurvey byteTie = survey("Z", 2, 1L);
        check(SurveyOrders.BY_BYTES_DESC.compare(a, byteTie) < 0, "ascending ID on equal bytes");
        AcceptedSurvey zeroTie = survey("A", 9, 1L);
        check(SurveyOrders.BY_BYTES_DESC.compare(a, zeroTie) == 0 && !a.equals(zeroTie), "comparison equality not object equality");
        check(OrderedViews.sorted(List.of(zeroTie, a), SurveyOrders.BY_BYTES_DESC).equals(List.of(zeroTie, a)), "zero comparison retains distinct entries");
        check(SurveyOrders.BY_BYTES_DESC.compare(b, c) < 0 && SurveyOrders.BY_BYTES_DESC.compare(c, a) < 0
                && SurveyOrders.BY_BYTES_DESC.compare(b, a) < 0, "representative transitivity");

        SurveyRegistry store = new SurveyRegistry();
        new ManifestImporter(store).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        List<AcceptedSurvey> original = store.snapshot();
        List<AcceptedSurvey> ordered = OrderedViews.sorted(original, SurveyOrders.BY_IMAGES_DESC);
        check("SUR-1601".equals(ordered.get(0).getId()) && "SUR-1603".equals(ordered.get(3).getId()), "actual manifest image order");
        Page<AcceptedSurvey> top = Page.from(ordered, 0, 2);
        check(top.getItems().equals(ordered.subList(0, 2)) && top.getNextOffset() == 2 && top.hasNext(), "sort before paginate");
        check(store.snapshot().equals(original) && "SUR-1602".equals(store.snapshot().get(0).getId()), "registry insertion order unchanged");
        check(store.size() == 4 && new SurveyInventoryReport(store).totalImages() == 37L, "registry values unchanged");
        List<AcceptedSurvey> byBytes = OrderedViews.sorted(original, SurveyOrders.BY_BYTES_DESC);
        check(byBytes.equals(ordered), "actual fixture byte ranking");
        System.out.println(passed + " checks passed");
    }
}
