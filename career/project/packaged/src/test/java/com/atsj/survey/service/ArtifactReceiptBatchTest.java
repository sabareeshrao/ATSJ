package com.atsj.survey.service;

import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import com.atsj.survey.service.ArtifactReceiptBatch.Request;
import com.atsj.survey.service.ArtifactReceiptBatch.Status;

public final class ArtifactReceiptBatchTest {
    private static int checks;
    private static final Clock CLOCK = Clock.fixed(Instant.parse("2026-12-17T00:00:00Z"), ZoneOffset.UTC);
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

    private static void mixedBatch(Path dir) throws Exception {
        Path artifact = dir.resolve("inventory.zip");
        Files.writeString(artifact, "abc");
        Path receipt = dir.resolve("valid.receipt");
        ArtifactReceiptCodec.publish(receipt, ArtifactReceiptService.observe(artifact, CLOCK), CsvFilePublisher.Mode.CREATE);
        Path invalid = dir.resolve("invalid.receipt");
        Files.writeString(invalid, "ATSJ-RECEIPT/2\n");
        Path changed = Files.createDirectory(dir.resolve("changed")).resolve("inventory.zip");
        Files.writeString(changed, "abd");
        Path absent = dir.resolve("absent.zip");
        Request valid = new Request(artifact, receipt);
        var requests = new ArrayList<>(List.of(valid, new Request(absent, invalid),
                new Request(changed, receipt), new Request(artifact, dir.resolve("missing.receipt")),
                new Request(absent, receipt), new Request(dir.getRoot(), receipt), valid));
        var report = ArtifactReceiptBatch.verify(requests);
        check(report.outcomes().size() == requests.size(), "One typed outcome per occurrence");
        check(report.outcomes().stream().map(ArtifactReceiptBatch.Outcome::request).toList().equals(requests), "Original order including duplicate request");
        check(report.outcomes().stream().map(ArtifactReceiptBatch.Outcome::status).toList().equals(List.of(
                Status.MATCH, Status.INVALID_RECEIPT, Status.MISMATCH, Status.RECEIPT_IO_ERROR,
                Status.ARTIFACT_IO_ERROR, Status.INVALID_ARTIFACT, Status.MATCH)), "Exact stage-specific mixed statuses and continuation");
        check(report.outcomes().get(0) instanceof ArtifactReceiptBatch.Matched, "Matched typed result");
        check(report.outcomes().get(2) instanceof ArtifactReceiptBatch.Mismatched, "Mismatch typed result");
        var mismatch = (ArtifactReceiptBatch.Mismatched) report.outcomes().get(2);
        check(mismatch.verification().filenameMatches() && mismatch.verification().sizeMatches()
                && !mismatch.verification().digestMatches(), "Mismatch retains detailed flags");
        var rejected = (ArtifactReceiptBatch.Failed) report.outcomes().get(1);
        check(rejected.diagnostic().contains("RECEIPT_UNSUPPORTED_VERSION"), "Invalid receipt error precedes missing artifact error");
        check(((ArtifactReceiptBatch.Failed) report.outcomes().get(3)).diagnostic().contains("NoSuchFileException"), "Receipt I/O diagnostic retained");
        check(((ArtifactReceiptBatch.Failed) report.outcomes().get(4)).diagnostic().contains("NoSuchFileException"), "Artifact I/O diagnostic retained");
        check(report.counts().get(Status.MATCH) == 2, "Two match occurrences");
        for (Status status : Status.values()) {
            if (status != Status.MATCH) check(report.counts().get(status) == 1, "One " + status + " occurrence");
        }
        check(report.counts().values().stream().mapToLong(Long::longValue).sum() == 7, "Counts reconcile to total");
        check(!report.allMatched(), "Mixed report not all matched");
        requests.clear();
        check(report.outcomes().size() == 7, "Report independent of mutable input");
        rejects(UnsupportedOperationException.class, () -> report.outcomes().clear(), "Outcome list immutable");
        rejects(UnsupportedOperationException.class, () -> report.counts().clear(), "Summary map immutable");
        check(Files.readString(artifact).equals("abc") && Files.readString(changed).equals("abd"), "Batch never changes artifacts");
        check(!Files.exists(absent), "No missing artifact created");
        var success = ArtifactReceiptBatch.verify(List.of(valid, valid));
        check(success.allMatched() && success.counts().get(Status.MATCH) == 2, "All-valid duplicate batch");
        check(success.counts().get(Status.MISMATCH) == 0, "Zero category retained");
    }

    private static void invariants(Path dir) throws Exception {
        var empty = ArtifactReceiptBatch.verify(List.of());
        check(empty.allMatched() && empty.outcomes().isEmpty(), "Empty batch allMatched by vacuous truth");
        check(empty.counts().size() == Status.values().length && empty.counts().values().stream().allMatch(n -> n == 0), "Empty batch includes all zero counts");
        var request = new Request(dir.resolve("x"), dir.resolve("y"));
        rejects(NullPointerException.class, () -> ArtifactReceiptBatch.verify(null), "Null batch rejected");
        rejects(NullPointerException.class, () -> ArtifactReceiptBatch.verify(Arrays.asList(request, null)), "Null request rejected before processing");
        rejects(NullPointerException.class, () -> new Request(null, dir), "Null artifact path rejected");
        rejects(NullPointerException.class, () -> new Request(dir, null), "Null receipt path rejected");
        rejects(IllegalArgumentException.class, () -> new ArtifactReceiptBatch.Failed(request, Status.MATCH, "bad"), "Failure cannot claim match");
        rejects(IllegalArgumentException.class, () -> new ArtifactReceiptBatch.Failed(request, Status.INVALID_RECEIPT, ""), "Blank failure diagnostic rejected");
        rejects(NullPointerException.class, () -> new ArtifactReceiptBatch.Report(Arrays.asList((ArtifactReceiptBatch.Outcome) null)), "Null report entry rejected");
    }

    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("atsj-receipt-batch-");
        try { mixedBatch(dir); invariants(dir); }
        finally {
            try (var paths = Files.walk(dir)) {
                for (Path path : paths.sorted(Comparator.reverseOrder()).toList()) Files.delete(path);
            }
        }
        check(!Files.exists(dir), "Isolated test directory removed");
        System.out.println(checks + " checks passed");
    }
}
