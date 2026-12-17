package com.atsj.survey.service;

import java.io.IOException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Collections;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;

public record ManifestValidationReport(List<Row> rows) {
    public enum Status {
        REJECTED, MATCH, MISMATCH, INVALID_RECEIPT, RECEIPT_IO_ERROR, INVALID_ARTIFACT, ARTIFACT_IO_ERROR
    }
    public enum Code {
        NONE, REQUEST_ROW_COLUMNS, REQUEST_PATH_POLICY, REQUEST_PATH_SYMLINK,
        INVALID_RECEIPT, RECEIPT_IO_ERROR, INVALID_ARTIFACT, ARTIFACT_IO_ERROR
    }
    public record Comparison(boolean filenameMatch, boolean sizeMatch, boolean digestMatch) {
        public boolean matches() { return filenameMatch && sizeMatch && digestMatch; }
    }

    public record Row(int line, Status status, Code code, Optional<Comparison> comparison) {
        public Row {
            if (line < 2) throw new IllegalArgumentException("REPORT_DATA_LINE");
            Objects.requireNonNull(status, "status");
            Objects.requireNonNull(code, "code");
            Objects.requireNonNull(comparison, "comparison");
            switch (status) {
                case MATCH, MISMATCH -> {
                    if (code != Code.NONE || comparison.isEmpty()
                            || comparison.get().matches() != (status == Status.MATCH))
                        throw new IllegalArgumentException("REPORT_COMPARISON_INCONSISTENT");
                }
                case REJECTED -> {
                    if (comparison.isPresent() || !(code == Code.REQUEST_ROW_COLUMNS
                            || code == Code.REQUEST_PATH_POLICY || code == Code.REQUEST_PATH_SYMLINK))
                        throw new IllegalArgumentException("REPORT_REJECTION_INCONSISTENT");
                }
                default -> {
                    if (comparison.isPresent() || !code.name().equals(status.name()))
                        throw new IllegalArgumentException("REPORT_FAILURE_INCONSISTENT");
                }
            }
        }
    }

    public ManifestValidationReport {
        rows = List.copyOf(rows);
        if (rows.size() > BatchRequestManifest.MAX_ROWS) throw new IllegalArgumentException("REPORT_TOO_MANY_ROWS");
        for (int i = 0; i < rows.size(); i++) {
            if (rows.get(i).line() != i + 2) throw new IllegalArgumentException("REPORT_LINE_ORDER");
        }
    }
    public Map<Status, Long> counts() {
        var result = new EnumMap<Status, Long>(Status.class);
        for (Status status : Status.values()) result.put(status, 0L);
        for (Row row : rows) result.merge(row.status(), 1L, Long::sum);
        return Collections.unmodifiableMap(result);
    }
    public boolean allMatched() {
        return rows.stream().allMatch(row -> row.status() == Status.MATCH);
    }

    private static Comparison flags(ArtifactReceiptService.Verification verified) {
        return new Comparison(verified.filenameMatches(), verified.sizeMatches(), verified.digestMatches());
    }
    private static Row project(int line, ArtifactReceiptBatch.Outcome outcome) {
        return switch (outcome) {
            case ArtifactReceiptBatch.Matched matched ->
                    new Row(line, Status.MATCH, Code.NONE, Optional.of(flags(matched.verification())));
            case ArtifactReceiptBatch.Mismatched mismatch ->
                    new Row(line, Status.MISMATCH, Code.NONE, Optional.of(flags(mismatch.verification())));
            case ArtifactReceiptBatch.Failed failed ->
                    new Row(line, Status.valueOf(failed.status().name()), Code.valueOf(failed.status().name()),
                            Optional.empty());
        };
    }

    public static ManifestValidationReport validate(Path manifest, Path trustedRoot) throws IOException {
        var parsed = BatchRequestManifest.read(manifest, trustedRoot);
        var batch = ArtifactReceiptBatch.verify(parsed.requests());
        var outcomes = batch.outcomes().iterator();
        List<Row> rows = new ArrayList<>();
        for (var source : parsed.rows()) {
            if (source instanceof BatchRequestManifest.Rejected rejected) {
                rows.add(new Row(rejected.line(), Status.REJECTED, Code.valueOf(rejected.code()), Optional.empty()));
            } else {
                var accepted = (BatchRequestManifest.Accepted) source;
                var outcome = outcomes.next();
                if (!accepted.request().equals(outcome.request())) throw new IllegalStateException("REPORT_REQUEST_ORDER");
                rows.add(project(source.line(), outcome));
            }
        }
        if (outcomes.hasNext()) throw new IllegalStateException("REPORT_EXTRA_OUTCOME");
        return new ManifestValidationReport(rows);
    }
}
