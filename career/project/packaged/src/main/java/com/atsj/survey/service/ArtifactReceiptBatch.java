package com.atsj.survey.service;

import java.io.IOException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Collections;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import com.atsj.survey.domain.ArtifactReceipt;

public final class ArtifactReceiptBatch {
    private ArtifactReceiptBatch() {}

    public enum Status {
        MATCH, MISMATCH, INVALID_RECEIPT, RECEIPT_IO_ERROR, INVALID_ARTIFACT, ARTIFACT_IO_ERROR
    }

    public record Request(Path artifact, Path receipt) {
        public Request {
            Objects.requireNonNull(artifact, "artifact");
            Objects.requireNonNull(receipt, "receipt");
        }
    }

    public sealed interface Outcome permits Matched, Mismatched, Failed {
        Request request();
        Status status();
    }

    public record Matched(Request request, ArtifactReceiptService.Verification verification) implements Outcome {
        public Matched {
            Objects.requireNonNull(request, "request");
            if (!Objects.requireNonNull(verification, "verification").matches()) {
                throw new IllegalArgumentException("EXPECTED_MATCH");
            }
        }
        @Override public Status status() { return Status.MATCH; }
    }

    public record Mismatched(Request request, ArtifactReceiptService.Verification verification) implements Outcome {
        public Mismatched {
            Objects.requireNonNull(request, "request");
            if (Objects.requireNonNull(verification, "verification").matches()) {
                throw new IllegalArgumentException("EXPECTED_MISMATCH");
            }
        }
        @Override public Status status() { return Status.MISMATCH; }
    }

    public record Failed(Request request, Status status, String diagnostic) implements Outcome {
        public Failed {
            Objects.requireNonNull(request, "request");
            Objects.requireNonNull(status, "status");
            Objects.requireNonNull(diagnostic, "diagnostic");
            if (status == Status.MATCH || status == Status.MISMATCH) {
                throw new IllegalArgumentException("EXPECTED_FAILURE_STATUS");
            }
            if (diagnostic.isBlank()) throw new IllegalArgumentException("MISSING_DIAGNOSTIC");
        }
    }

    public record Report(List<Outcome> outcomes) {
        public Report {
            outcomes = List.copyOf(outcomes);
        }
        public Map<Status, Long> counts() {
            var counts = new EnumMap<Status, Long>(Status.class);
            for (Status status : Status.values()) counts.put(status, 0L);
            for (Outcome outcome : outcomes) counts.merge(outcome.status(), 1L, Long::sum);
            return Collections.unmodifiableMap(counts);
        }
        public boolean allMatched() {
            return outcomes.stream().allMatch(outcome -> outcome.status() == Status.MATCH);
        }
    }

    private static Failed failure(Request request, Status status, Exception error) {
        String diagnostic = error.getClass().getSimpleName() + ": " + error.getMessage();
        return new Failed(request, status, diagnostic);
    }

    private static Outcome verifyOne(Request request) {
        final ArtifactReceipt expected;
        try {
            expected = ArtifactReceiptCodec.read(request.receipt());
        } catch (IllegalArgumentException ex) {
            return failure(request, Status.INVALID_RECEIPT, ex);
        } catch (IOException ex) {
            return failure(request, Status.RECEIPT_IO_ERROR, ex);
        }
        final ArtifactReceiptService.Verification verification;
        try {
            verification = ArtifactReceiptService.verify(request.artifact(), expected);
        } catch (IllegalArgumentException ex) {
            return failure(request, Status.INVALID_ARTIFACT, ex);
        } catch (IOException ex) {
            return failure(request, Status.ARTIFACT_IO_ERROR, ex);
        }
        return verification.matches() ? new Matched(request, verification) : new Mismatched(request, verification);
    }

    public static Report verify(List<Request> requests) {
        List<Request> snapshot = List.copyOf(requests);
        List<Outcome> outcomes = new ArrayList<>();
        for (Request request : snapshot) outcomes.add(verifyOne(request));
        return new Report(outcomes);
    }
}
