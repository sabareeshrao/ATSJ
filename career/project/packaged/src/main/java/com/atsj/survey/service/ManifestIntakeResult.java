package com.atsj.survey.service;

import com.atsj.survey.service.ManifestIntakeReceipt.*;
import java.util.Objects;
import java.util.OptionalInt;
import java.util.OptionalLong;

/** Stable application result: no checked causes, adapter payloads or filesystem paths. */
public final class ManifestIntakeResult {
    public enum Status {
        APPLIED, EMPTY, ROW_REJECTED, BUSINESS_REJECTED, STALE,
        FILE_REJECTED, READ_FAILURE, WORKER_FAILURE, WRITE_UNCERTAIN
    }
    public enum Publication { COMMITTED, NO_PUBLICATION, UNKNOWN }
    public enum Action { NONE, REFRESH_AND_DECIDE, RECONCILE_BEFORE_RETRY }

    public sealed interface Detail permits Version, Row, Business, Conflict, FileCode, InfrastructureCode, NoDetail {}
    public record Version(OptionalLong observed) implements Detail {}
    public record Row(int line, String code) implements Detail {}
    public record Business(int line, String reason, String id, OptionalLong observed) implements Detail {}
    public record Conflict(long expected, long actual) implements Detail {}
    public record FileCode(String code) implements Detail {}
    public record InfrastructureCode(String code) implements Detail {}
    public record NoDetail() implements Detail {}

    private final Status status;
    private final Publication publication;
    private final OptionalInt committedInserts;
    private final OptionalInt registryTotal;
    private final Detail detail;

    // Only the exhaustive projection constructs a result, preserving the receipt invariants.
    private ManifestIntakeResult(Status status, ManifestIntakeReceipt receipt, Detail detail) {
        this.status = status;
        this.publication = switch (receipt.publication()) {
            case COMMITTED -> Publication.COMMITTED;
            case NO_PUBLICATION -> Publication.NO_PUBLICATION;
            case UNKNOWN -> Publication.UNKNOWN;
        };
        this.committedInserts = receipt.committedInserts();
        this.registryTotal = receipt.registryTotal();
        this.detail = detail;
    }

    public Status status() { return status; }
    public Publication publication() { return publication; }
    public OptionalInt committedInserts() { return committedInserts; }
    public OptionalInt registryTotal() { return registryTotal; }
    public Detail detail() { return detail; }

    public Action action() {
        return switch (status) {
            case STALE -> Action.REFRESH_AND_DECIDE;
            case WRITE_UNCERTAIN -> Action.RECONCILE_BEFORE_RETRY;
            default -> Action.NONE;
        };
    }

    public static ManifestIntakeResult fromReceipt(ManifestIntakeReceipt receipt) {
        Objects.requireNonNull(receipt, "receipt");
        return switch (receipt) {
            case Published applied -> new ManifestIntakeResult(Status.APPLIED, receipt, new Version(applied.observedVersion()));
            case Empty empty -> new ManifestIntakeResult(Status.EMPTY, receipt, new Version(empty.observedVersion()));
            case RowRejected row -> new ManifestIntakeResult(Status.ROW_REJECTED, receipt,
                    new Row(row.result().line(), row.result().code()));
            case BusinessRejected rejected -> new ManifestIntakeResult(Status.BUSINESS_REJECTED, receipt,
                    new Business(rejected.physicalLine(), rejected.result().reason().name(),
                            rejected.result().id(), rejected.observedVersion()));
            case Stale stale -> new ManifestIntakeResult(Status.STALE, receipt,
                    new Conflict(stale.result().expected(), stale.result().actual()));
            case FileRejected file -> new ManifestIntakeResult(Status.FILE_REJECTED, receipt, new FileCode(file.code()));
            case ReadFailure ignored -> new ManifestIntakeResult(Status.READ_FAILURE, receipt,
                    new InfrastructureCode("FILE_IO_FAILURE"));
            case WorkerFailure ignored -> new ManifestIntakeResult(Status.WORKER_FAILURE, receipt,
                    new InfrastructureCode("WORKER_EXECUTION_FAILURE"));
            case WriteUncertain ignored -> new ManifestIntakeResult(Status.WRITE_UNCERTAIN, receipt, new NoDetail());
        };
    }
}
