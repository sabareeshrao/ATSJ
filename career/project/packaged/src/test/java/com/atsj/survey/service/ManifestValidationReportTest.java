package com.atsj.survey.service;

import java.io.StringWriter;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Clock;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.Code;
import com.atsj.survey.service.ManifestValidationReport.Comparison;
import com.atsj.survey.service.ManifestValidationReport.Row;
import com.atsj.survey.service.ManifestValidationReport.Status;

public final class ManifestValidationReportTest {
    private static int checks;
    private static final String HEADER = "artifact\treceipt\n";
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

    private static ManifestValidationReport mixed(Path dir) throws Exception {
        Path artifact = dir.resolve("inventory.zip");
        Files.writeString(artifact, "abc");
        ArtifactReceiptCodec.publish(dir.resolve("good.receipt"), ArtifactReceiptService.observe(artifact, Clock.systemUTC()),
                CsvFilePublisher.Mode.CREATE);
        Files.writeString(dir.resolve("bad.receipt"), "ATSJ-RECEIPT/2\n");
        Path changed = Files.createDirectory(dir.resolve("changed")).resolve("inventory.zip");
        Files.writeString(changed, "abd");
        Path manifest = dir.resolve("requests.tsv");
        Files.writeString(manifest, HEADER + "inventory.zip\tgood.receipt\n../escape.zip\tgood.receipt\n"
                + "changed/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\n"
                + "inventory.zip\tmissing.receipt\ninventory.zip\tbad.receipt\n"
                + "inventory.zip\tgood.receipt\n");
        var report = ManifestValidationReport.validate(manifest, dir);
        check(report.rows().stream().map(Row::line).toList().equals(List.of(2,3,4,5,6,7,8)), "Physical lines preserved including rejection");
        check(report.rows().stream().map(Row::status).toList().equals(List.of(Status.MATCH, Status.REJECTED,
                Status.MISMATCH, Status.ARTIFACT_IO_ERROR, Status.RECEIPT_IO_ERROR, Status.INVALID_RECEIPT,
                Status.MATCH)), "Exact order of mixed statuses");
        check(report.rows().get(0).comparison().orElseThrow().matches(), "Match flags retained");
        check(report.rows().get(1).code() == Code.REQUEST_PATH_POLICY && report.rows().get(1).comparison().isEmpty(), "Stable rejection code without comparison");
        check(report.rows().get(2).comparison().orElseThrow().equals(new Comparison(true,true,false)), "Mismatch keeps true and false flags");
        check(report.rows().get(3).code() == Code.ARTIFACT_IO_ERROR && report.rows().get(3).comparison().isEmpty(), "Artifact failure code without raw message");
        check(report.rows().get(4).code() == Code.RECEIPT_IO_ERROR && report.rows().get(5).code() == Code.INVALID_RECEIPT, "Stage failure codes");
        check(report.rows().get(6).comparison().equals(report.rows().get(0).comparison()), "Duplicate final match retained");
        check(report.counts().get(Status.MATCH) == 2 && report.counts().get(Status.REJECTED) == 1, "Summary reconciles matches and rejections");
        check(report.counts().get(Status.INVALID_ARTIFACT) == 0 && report.counts().size() == Status.values().length, "Zero category and exact count vocabulary");
        check(report.counts().values().stream().mapToLong(Long::longValue).sum() == 7 && !report.allMatched(), "Derived total and aggregate verdict");
        check(Files.readString(artifact).equals("abc") && Files.readString(changed).equals("abd"), "Source artifacts unchanged");
        return report;
    }

    private static void invariants(ManifestValidationReport report) throws Exception {
        var mutable = new ArrayList<>(report.rows());
        var copy = new ManifestValidationReport(mutable);
        mutable.clear();
        check(copy.rows().equals(report.rows()), "Report snapshots caller list");
        rejects(UnsupportedOperationException.class, () -> report.rows().clear(), "Rows immutable");
        rejects(UnsupportedOperationException.class, () -> report.counts().clear(), "Derived counts immutable");
        rejects(IllegalArgumentException.class, () -> new ManifestValidationReport(List.of(report.rows().get(1))), "Nonconsecutive physical lines rejected");
        rejects(IllegalArgumentException.class, () -> new Row(1, Status.MATCH, Code.NONE, Optional.of(new Comparison(true,true,true))), "Header is not data");
        rejects(IllegalArgumentException.class, () -> new Row(2, Status.MATCH, Code.NONE, Optional.of(new Comparison(false,true,true))), "Match must have all true flags");
        rejects(IllegalArgumentException.class, () -> new Row(2, Status.MISMATCH, Code.NONE, Optional.empty()), "Mismatch requires flags");
        rejects(IllegalArgumentException.class, () -> new Row(2, Status.REJECTED, Code.NONE, Optional.empty()), "Rejection requires recognized code");
        rejects(IllegalArgumentException.class, () -> new Row(2, Status.ARTIFACT_IO_ERROR, Code.RECEIPT_IO_ERROR, Optional.empty()), "Stage code must match status");
        rejects(IllegalArgumentException.class, () -> new Row(2, Status.INVALID_RECEIPT, Code.INVALID_RECEIPT, Optional.of(new Comparison(true,true,true))), "Failure cannot carry comparison");
        var empty = new ManifestValidationReport(List.of());
        check(empty.rows().isEmpty() && empty.allMatched() && empty.counts().values().stream().allMatch(n -> n == 0), "Empty report counts and verdict");
    }

    private static void export(Path dir, ManifestValidationReport report) throws Exception {
        var text = new StringWriter();
        ManifestValidationCsv.write(report, text);
        String csv = text.toString();
        check(csv.startsWith(ManifestValidationCsv.HEADER + "\r\n"), "Exact CSV schema and CRLF");
        check(csv.contains("4,MISMATCH,,true,true,false\r\n"), "Comparison false distinct from unavailable field");
        check(csv.contains("3,REJECTED,REQUEST_PATH_POLICY,,,\r\n"), "Rejection cells not applicable");
        check(csv.contains("5,ARTIFACT_IO_ERROR,ARTIFACT_IO_ERROR,,,\r\n"), "Failure uses stable stage code");
        check(!csv.contains(dir.toString()) && !csv.contains("NoSuchFileException") && !csv.contains("inventory.zip"), "Export excludes paths and raw exception messages");
        var destination = dir.resolve("validation.csv");
        check(ManifestValidationCsv.publish(report, destination).equals(destination.toAbsolutePath()), "Staged publication returns exact target");
        check(Files.readString(destination).equals(csv), "Published bytes match writer");
        rejects(FileAlreadyExistsException.class, () -> ManifestValidationCsv.publish(new ManifestValidationReport(List.of()), destination), "CREATE refuses existing destination");
        check(Files.readString(destination).equals(csv), "Collision leaves previous report unchanged");
        try (var entries = Files.list(dir)) {
            check(entries.noneMatch(p -> p.getFileName().toString().startsWith(".atsj-export-")), "No staged temporary file remains");
        }
        var empty = new StringWriter();
        ManifestValidationCsv.write(new ManifestValidationReport(List.of()), empty);
        check(empty.toString().equals(ManifestValidationCsv.HEADER + "\r\n"), "Empty export has header only");
    }

    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("atsj-validation-report-");
        try {
            var report = mixed(dir);
            invariants(report);
            export(dir, report);
        } finally {
            try (var paths = Files.walk(dir)) {
                for (Path path : paths.sorted(Comparator.reverseOrder()).toList()) Files.delete(path);
            }
        }
        check(!Files.exists(dir), "Isolated test directory removed");
        System.out.println(checks + " checks passed");
    }
}
