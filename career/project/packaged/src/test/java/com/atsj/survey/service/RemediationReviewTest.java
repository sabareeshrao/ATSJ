package com.atsj.survey.service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.Code;
import com.atsj.survey.service.ManifestValidationReport.Comparison;
import com.atsj.survey.service.ManifestValidationReport.Row;
import com.atsj.survey.service.ManifestValidationReport.Status;
import com.atsj.survey.service.RemediationReview.Category;

public final class RemediationReviewTest {
    private static int checks;
    @FunctionalInterface private interface Attempt { void run() throws Exception; }
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        checks++;
        System.out.println("PASS " + label);
    }
    private static void rejects(Class<? extends Exception> type, Attempt action, String label) throws Exception {
        try { action.run(); }
        catch (Exception ex) { check(type.isInstance(ex), label + " (" + ex.getClass().getSimpleName() + ")"); return; }
        throw new AssertionError("Expected rejection: " + label);
    }
    private static Row failed(int line, Status status, Code code) {
        return new Row(line, status, code, Optional.empty());
    }
    private static Row compared(int line, boolean matched) {
        return new Row(line, matched ? Status.MATCH : Status.MISMATCH, Code.NONE,
                Optional.of(new Comparison(true, true, matched)));
    }
    private static List<Integer> lines(RemediationReview review) {
        return review.items().stream().map(item -> item.row().line()).toList();
    }

    private static ManifestValidationReport mixed() {
        return new ManifestValidationReport(List.of(
                failed(2, Status.INVALID_RECEIPT, Code.INVALID_RECEIPT),
                failed(3, Status.ARTIFACT_IO_ERROR, Code.ARTIFACT_IO_ERROR),
                compared(4, false),
                failed(5, Status.RECEIPT_IO_ERROR, Code.RECEIPT_IO_ERROR),
                compared(6, true),
                failed(7, Status.REJECTED, Code.REQUEST_PATH_POLICY),
                failed(8, Status.REJECTED, Code.REQUEST_ROW_COLUMNS),
                failed(9, Status.REJECTED, Code.REQUEST_PATH_SYMLINK),
                compared(10, false),
                compared(11, true),
                failed(12, Status.INVALID_ARTIFACT, Code.INVALID_ARTIFACT)));
    }

    private static void selection() throws Exception {
        var report = mixed();
        var snapshot = List.copyOf(report.rows());
        var review = RemediationReview.from(report, 3);
        check(review.totalIssues() == 9 && review.items().size() == 3 && review.omitted() == 6, "Limit and omitted count reconcile");
        check(lines(review).equals(List.of(7,9,4)), "Late paths displace earlier lower priorities; same priority uses line");
        check(review.counts().get(Category.PATH_REVIEW) == 2, "Path policy and symlink share category");
        check(review.counts().get(Category.INTEGRITY_REVIEW) == 2, "Integrity mismatch counted independent of selection");
        check(review.counts().get(Category.MANIFEST_FORMAT) == 1, "Row shape mapped to manifest format");
        check(review.counts().get(Category.RECEIPT_REVIEW) == 2, "Receipt invalid and I/O share category");
        check(review.counts().get(Category.ARTIFACT_REVIEW) == 2, "Artifact invalid and I/O share category");
        check(review.counts().values().stream().mapToLong(Long::longValue).sum() == review.totalIssues(), "All category counts reconcile");
        var all = RemediationReview.from(report, 256);
        check(lines(all).equals(List.of(7,9,4,10,8,2,5,3,12)), "Full explicit order and stable physical-line ties");
        check(review.items().equals(all.items().subList(0,3)) && all.omitted() == 0, "Bounded review equals complete prefix");
        check(all.items().stream().noneMatch(x -> x.row().status() == Status.MATCH), "Matching rows excluded");
        check(all.items().get(2).row().comparison().orElseThrow().equals(new Comparison(true,true,false)), "Original mismatch flags remain accessible");
        check(RemediationReview.from(report, 1).items().getFirst().row().line() == 7, "Tie at cutoff retains earlier physical line");
        check(report.rows().equals(snapshot), "Original report unchanged");
        rejects(UnsupportedOperationException.class, () -> review.items().clear(), "Selected items immutable");
        rejects(UnsupportedOperationException.class, () -> review.counts().clear(), "Category counts immutable");
        rejects(IllegalArgumentException.class, () -> new RemediationReview.Item(Category.PATH_REVIEW, compared(2,true)), "Match cannot become remediation item");
        rejects(IllegalArgumentException.class, () -> new RemediationReview.Item(Category.ARTIFACT_REVIEW, compared(2,false)), "Incorrect category rejected");
    }

    private static void boundaries() throws Exception {
        var report = mixed();
        var zero = RemediationReview.from(report, 0);
        check(zero.items().isEmpty() && zero.omitted() == 9 && zero.totalIssues() == 9, "Zero limit is counts only");
        check(zero.counts().equals(RemediationReview.from(report, 3).counts()), "Category counts independent of capacity");
        rejects(IllegalArgumentException.class, () -> RemediationReview.from(report, -1), "Negative limit rejected");
        rejects(IllegalArgumentException.class, () -> RemediationReview.from(report, 257), "Over-limit rejected");
        rejects(NullPointerException.class, () -> RemediationReview.from(null, 1), "Null report rejected");
        var empty = RemediationReview.from(new ManifestValidationReport(List.of()), 5);
        check(empty.totalIssues() == 0 && empty.omitted() == 0 && empty.items().isEmpty(), "Empty report yields empty review");
        check(empty.counts().size() == Category.values().length && empty.counts().values().stream().allMatch(x -> x == 0), "Empty report includes zero categories");
        var good = RemediationReview.from(new ManifestValidationReport(List.of(compared(2,true),compared(3,true))), 5);
        check(good.items().isEmpty() && good.totalIssues() == 0, "All matched report has no remediation");
    }

    private static int oraclePriority(Row row) {
        return switch (row.status()) {
            case REJECTED -> row.code() == Code.REQUEST_ROW_COLUMNS ? 30 : 10;
            case MISMATCH -> 20;
            case INVALID_RECEIPT, RECEIPT_IO_ERROR -> 40;
            case INVALID_ARTIFACT, ARTIFACT_IO_ERROR -> 50;
            case MATCH -> 999;
        };
    }
    private static void maximum() {
        List<Row> rows = new ArrayList<>();
        for (int line = 2; line < 258; line++) {
            rows.add(switch (line % 5) {
                case 0 -> failed(line, Status.ARTIFACT_IO_ERROR, Code.ARTIFACT_IO_ERROR);
                case 1 -> compared(line, true);
                case 2 -> compared(line, false);
                case 3 -> failed(line, Status.REJECTED, Code.REQUEST_PATH_POLICY);
                default -> failed(line, Status.INVALID_RECEIPT, Code.INVALID_RECEIPT);
            });
        }
        var report = new ManifestValidationReport(rows);
        var oracle = rows.stream().filter(row -> row.status() != Status.MATCH)
                .sorted(Comparator.comparingInt(RemediationReviewTest::oraclePriority).thenComparingInt(Row::line))
                .toList();
        for (int limit : List.of(0,1,2,17,100,255,256)) {
            var result = RemediationReview.from(report, limit);
            check(result.items().stream().map(RemediationReview.Item::row).toList().equals(oracle.stream().limit(limit).toList()),
                    "Bounded heap equals full-sort oracle at max input and limit " + limit);
            check(result.totalIssues() == oracle.size() && result.items().size() + result.omitted() == oracle.size(),
                    "Reconcile max-input counts at limit " + limit);
        }
        check(report.rows().size() == 256, "Maximum input retained");
    }

    public static void main(String[] args) throws Exception {
        selection();
        boundaries();
        maximum();
        System.out.println(checks + " checks passed");
    }
}
