package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.util.Page;

public final class PageTest {
    private static int passed;

    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }

    private static void reject(List<String> source, int offset, int limit, String code) {
        try {
            Page.from(source, offset, limit);
            throw new AssertionError("Expected " + code);
        } catch (IllegalArgumentException e) {
            check(code.equals(e.getMessage()), code + " offset=" + offset + " limit=" + limit);
        }
    }

    public static void main(String[] args) throws Exception {
        List<String> ids = new ArrayList<>(List.of("A", "B", "C", "D"));
        Page<String> first = Page.from(ids, 0, 2);
        check(first.getItems().equals(List.of("A", "B")), "first page order");
        check(first.getOffset() == 0 && first.getTotal() == 4, "first page metadata");
        check(first.hasNext() && first.getNextOffset() == 2, "first page next offset");
        Page<String> last = Page.from(ids, 2, 5);
        check(last.getItems().equals(List.of("C", "D")), "partial final page");
        check(!last.hasNext() && last.getNextOffset() == 4, "final page boundary");
        Page<String> end = Page.from(ids, 4, 2);
        check(end.getItems().isEmpty() && !end.hasNext() && end.getNextOffset() == 4, "offset at total");
        Page<String> empty = Page.from(List.of(), 0, 1);
        check(empty.getItems().isEmpty() && empty.getTotal() == 0 && !empty.hasNext(), "empty source");
        Page<String> huge = Page.from(ids, 1, Integer.MAX_VALUE);
        check(huge.getItems().equals(List.of("B", "C", "D")), "overflow-safe large limit");
        reject(ids, -1, 2, "INVALID_PAGE_OFFSET");
        reject(ids, 5, 2, "INVALID_PAGE_OFFSET");
        reject(ids, 0, 0, "INVALID_PAGE_LIMIT");
        reject(ids, 0, -1, "INVALID_PAGE_LIMIT");
        reject(null, 0, 1, "MISSING_PAGE_SOURCE");

        ids.set(0, "CHANGED");
        ids.add("E");
        check(first.getItems().equals(List.of("A", "B")) && first.getTotal() == 4, "source mutation does not alter page");
        try {
            first.getItems().add("X");
            throw new AssertionError("Expected immutable items");
        } catch (UnsupportedOperationException expected) {
            check(first.getItems().size() == 2, "immutable page items");
        }
        try {
            Page.from(Arrays.asList("A", null), 0, 2);
            throw new AssertionError("Expected selected null rejection");
        } catch (NullPointerException expected) {
            check(true, "selected null element rejected");
        }
        check(Page.from(Arrays.asList("A", null), 0, 1).getItems().equals(List.of("A")), "null outside selected slice not scanned");
        Page<CharSequence> view = Page.<CharSequence>from(List.of("SUR-X"), 0, 1);
        List<Integer> values = List.of(3, 5);
        Page<Number> numbers = Page.<Number>from(values, 0, 2);
        check(view.getItems().get(0).length() == 5 && numbers.getItems().get(1).intValue() == 5, "producer wildcard and typed reads");

        SurveyRegistry store = new SurveyRegistry();
        ManifestImportResult result = new ManifestImporter(store).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        Page<AcceptedSurvey> surveys = Page.from(store.snapshot(), 0, 2);
        Page<ManifestRowOutcome> outcomes = Page.from(result.getOutcomes(), 0, 3);
        check(surveys.getTotal() == 4 && "SUR-1602".equals(surveys.getItems().get(0).getId()), "accepted survey page");
        check(outcomes.getTotal() == 11 && "DUPLICATE_ID".equals(outcomes.getItems().get(2).getCode()), "row outcome page");
        check(store.size() == 4 && new SurveyInventoryReport(store).totalImages() == 37L, "review does not mutate registry");
        System.out.println(passed + " checks passed");
    }
}
