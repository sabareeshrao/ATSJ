package com.atsj.survey.service;

import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ParallelManifestIntake.InvalidRow;
import com.atsj.survey.service.SurveyBatchWritePort.Applied;
import com.atsj.survey.service.SurveyBatchWritePort.Rejected;
import com.atsj.survey.service.SurveyBatchWritePort.WriteFailure;
import com.atsj.survey.service.VersionedSurveyBatchPort.StaleVersion;
import java.io.IOException;
import java.nio.charset.CharacterCodingException;
import java.util.Objects;
import java.util.Optional;
import java.util.OptionalInt;
import java.util.OptionalLong;
import java.util.concurrent.ExecutionException;

/** Opt-in receipt with known/unknown publication state; never an assertion of durable commit. */
public sealed interface ManifestIntakeReceipt permits ManifestIntakeReceipt.Published,
        ManifestIntakeReceipt.Empty, ManifestIntakeReceipt.RowRejected,
        ManifestIntakeReceipt.BusinessRejected, ManifestIntakeReceipt.Stale,
        ManifestIntakeReceipt.FileRejected, ManifestIntakeReceipt.ReadFailure,
        ManifestIntakeReceipt.WorkerFailure, ManifestIntakeReceipt.WriteUncertain {
    enum Publication { COMMITTED, NO_PUBLICATION, UNKNOWN }

    record Published(Applied result, OptionalLong observedVersion) implements ManifestIntakeReceipt {
        public Published {
            checkApplied(result);
            if (result.inserted() == 0) throw new IllegalArgumentException("RECEIPT_EXPECTED_INSERTS");
            checkVersion(observedVersion);
        }
    }

    // Absent result/version means the original unconditional header-only path did not call storage.
    record Empty(Optional<Applied> result, OptionalLong observedVersion) implements ManifestIntakeReceipt {
        public Empty {
            Objects.requireNonNull(result, "result");
            checkVersion(observedVersion);
            if (result.isPresent() != observedVersion.isPresent())
                throw new IllegalArgumentException("RECEIPT_EMPTY_VERSION_MISMATCH");
            result.ifPresent(applied -> {
                checkApplied(applied);
                if (applied.inserted() != 0) throw new IllegalArgumentException("RECEIPT_EXPECTED_EMPTY");
            });
        }
    }

    record RowRejected(InvalidRow result) implements ManifestIntakeReceipt {
        public RowRejected {
            Objects.requireNonNull(result, "result");
            if (result.line() < 2 || result.line() > BoundedManifestReader.MAX_ROWS + 1)
                throw new IllegalArgumentException("RECEIPT_INVALID_LINE");
            Objects.requireNonNull(result.code(), "code");
        }
    }

    record BusinessRejected(Rejected result, OptionalLong observedVersion) implements ManifestIntakeReceipt {
        public BusinessRejected {
            Objects.requireNonNull(result, "result");
            if (result.index() < 0 || result.index() >= BoundedManifestReader.MAX_ROWS)
                throw new IllegalArgumentException("RECEIPT_INVALID_INDEX");
            Objects.requireNonNull(result.reason(), "reason");
            checkVersion(observedVersion);
        }
        public int physicalLine() { return Math.addExact(result.index(), 2); }
    }

    record Stale(StaleVersion result) implements ManifestIntakeReceipt {
        public Stale {
            Objects.requireNonNull(result, "result");
            if (result.expected() < 0 || result.actual() < 0 || result.expected() == result.actual())
                throw new IllegalArgumentException("RECEIPT_INVALID_STALE_VERSION");
        }
    }

    // Input and encoding failures are file-level; do not invent an unobserved data line.
    record FileRejected(Exception cause) implements ManifestIntakeReceipt {
        public FileRejected {
            if (!(cause instanceof SurveyInputException || cause instanceof CharacterCodingException))
                throw new IllegalArgumentException("RECEIPT_EXPECTED_FILE_REJECTION");
        }
        public String code() {
            return cause instanceof SurveyInputException invalid ? invalid.getCode() : "INVALID_UTF8";
        }
    }
    record ReadFailure(IOException cause) implements ManifestIntakeReceipt {
        public ReadFailure { Objects.requireNonNull(cause, "cause"); }
    }
    record WorkerFailure(ExecutionException cause) implements ManifestIntakeReceipt {
        public WorkerFailure { Objects.requireNonNull(cause, "cause"); }
    }
    record WriteUncertain(WriteFailure cause) implements ManifestIntakeReceipt {
        public WriteUncertain { Objects.requireNonNull(cause, "cause"); }
    }

    default Publication publication() {
        return switch (this) {
            case Published ignored -> Publication.COMMITTED;
            case WriteUncertain ignored -> Publication.UNKNOWN;
            default -> Publication.NO_PUBLICATION;
        };
    }

    /** Known committed inserts, not attempted rows; empty indicates that the effect is unknown. */
    default OptionalInt committedInserts() {
        return switch (this) {
            case Published published -> OptionalInt.of(published.result().inserted());
            case WriteUncertain ignored -> OptionalInt.empty();
            default -> OptionalInt.of(0);
        };
    }

    default OptionalInt registryTotal() {
        return switch (this) {
            case Published published -> OptionalInt.of(published.result().total());
            case Empty empty -> empty.result().isPresent()
                    ? OptionalInt.of(empty.result().orElseThrow().total()) : OptionalInt.empty();
            default -> OptionalInt.empty();
        };
    }

    private static void checkApplied(Applied result) {
        Objects.requireNonNull(result, "result");
        // This importer emits only inserts; never silently report a broken adapter's counts.
        if (result.inserted() < 0 || result.inserted() > BoundedManifestReader.MAX_ROWS
                || result.replaced() != 0 || result.total() < result.inserted())
            throw new IllegalArgumentException("RECEIPT_INVALID_APPLIED_COUNTS");
    }

    private static void checkVersion(OptionalLong version) {
        Objects.requireNonNull(version, "version");
        if (version.isPresent() && version.getAsLong() < 0)
            throw new IllegalArgumentException("RECEIPT_INVALID_VERSION");
    }
}
