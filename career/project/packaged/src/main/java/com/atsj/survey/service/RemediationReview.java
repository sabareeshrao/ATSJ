package com.atsj.survey.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.PriorityQueue;
import com.atsj.survey.service.ManifestValidationReport.Row;

public final class RemediationReview {
    public enum Category {
        PATH_REVIEW(10), INTEGRITY_REVIEW(20), MANIFEST_FORMAT(30), RECEIPT_REVIEW(40), ARTIFACT_REVIEW(50);
        private final int priority;
        Category(int priority) { this.priority = priority; }
        public int priority() { return priority; }
    }

    public record Item(Category category, Row row) {
        public Item {
            Objects.requireNonNull(row, "row");
            if (Objects.requireNonNull(category, "category") != classify(row))
                throw new IllegalArgumentException("REMEDIATION_CATEGORY_MISMATCH");
        }
    }

    private static Category classify(Row row) {
        return switch (row.status()) {
            case MATCH -> throw new IllegalArgumentException("REMEDIATION_MATCH_NOT_ISSUE");
            case MISMATCH -> Category.INTEGRITY_REVIEW;
            case INVALID_RECEIPT, RECEIPT_IO_ERROR -> Category.RECEIPT_REVIEW;
            case INVALID_ARTIFACT, ARTIFACT_IO_ERROR -> Category.ARTIFACT_REVIEW;
            case REJECTED -> switch (row.code()) {
                case REQUEST_ROW_COLUMNS -> Category.MANIFEST_FORMAT;
                case REQUEST_PATH_POLICY, REQUEST_PATH_SYMLINK -> Category.PATH_REVIEW;
                default -> throw new IllegalArgumentException("REMEDIATION_REJECTION_CODE");
            };
        };
    }

    private static final Comparator<Item> ORDER = Comparator
            .comparingInt((Item item) -> item.category().priority())
            .thenComparingInt(item -> item.row().line());

    private final int limit;
    private final int totalIssues;
    private final Map<Category, Long> counts;
    private final List<Item> items;

    private RemediationReview(int limit, int totalIssues, Map<Category, Long> counts, List<Item> items) {
        this.limit = limit;
        this.totalIssues = totalIssues;
        this.counts = Collections.unmodifiableMap(new EnumMap<>(counts));
        this.items = List.copyOf(items);
    }

    public int limit() { return limit; }
    public int totalIssues() { return totalIssues; }
    public int omitted() { return totalIssues - items.size(); }
    public Map<Category, Long> counts() { return counts; }
    public List<Item> items() { return items; }

    public static void validateLimit(int limit) {
        if (limit < 0 || limit > BatchRequestManifest.MAX_ROWS)
            throw new IllegalArgumentException("REMEDIATION_LIMIT_RANGE");
    }

    public static RemediationReview from(ManifestValidationReport report, int limit) {
        Objects.requireNonNull(report, "report");
        validateLimit(limit);
        var counts = new EnumMap<Category, Long>(Category.class);
        for (Category category : Category.values()) counts.put(category, 0L);
        var worstFirst = new PriorityQueue<Item>(ORDER.reversed());
        int total = 0;
        for (Row row : report.rows()) {
            if (row.status() == ManifestValidationReport.Status.MATCH) continue;
            Category category = classify(row);
            counts.merge(category, 1L, Long::sum);
            total++;
            if (limit == 0) continue;
            var item = new Item(category, row);
            if (worstFirst.size() < limit) {
                worstFirst.offer(item);
            } else if (ORDER.compare(item, worstFirst.element()) < 0) {
                worstFirst.poll();
                worstFirst.offer(item);
            }
        }
        List<Item> selected = new ArrayList<>(worstFirst);
        selected.sort(ORDER);
        return new RemediationReview(limit, total, counts, selected);
    }
}
