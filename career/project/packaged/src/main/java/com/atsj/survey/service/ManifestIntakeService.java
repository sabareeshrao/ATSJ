package com.atsj.survey.service;

import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestIntakeReceipt.*;
import com.atsj.survey.service.ParallelManifestIntake.*;
import com.atsj.survey.service.SurveyBatchWritePort.*;
import com.atsj.survey.service.VersionedSurveyBatchPort.*;
import java.io.IOException;
import java.nio.charset.CharacterCodingException;
import java.nio.file.Path;
import java.util.Objects;
import java.util.Optional;
import java.util.OptionalLong;
import java.util.concurrent.ExecutionException;

/** Converts existing typed intake results and checked failures into operator receipts. */
public final class ManifestIntakeService {
    private final ParallelManifestIntake intake;

    public ManifestIntakeService(ParallelManifestIntake intake) {
        this.intake = Objects.requireNonNull(intake, "intake");
    }

    public ManifestIntakeReceipt importFile(Path path) throws InterruptedException {
        return capture(() -> switch (intake.importFile(path)) {
            case InvalidRow row -> new RowRejected(row);
            case NoChanges ignored -> new Empty(Optional.empty(), OptionalLong.empty());
            case Submitted submitted -> project(submitted.result(), OptionalLong.empty());
        });
    }

    public ManifestIntakeReceipt importFileIfVersion(Path path, long expectedVersion) throws InterruptedException {
        return capture(() -> switch (intake.importFileIfVersion(path, expectedVersion)) {
            case InvalidRow row -> new RowRejected(row);
            case ConditionalSubmitted submitted -> switch (submitted.result()) {
                case StaleVersion stale -> new Stale(stale);
                case VersionMatched matched -> project(matched.result(), OptionalLong.of(matched.version()));
            };
        });
    }

    private static ManifestIntakeReceipt project(Result result, OptionalLong version) {
        return switch (result) {
            case Applied applied -> applied.inserted() == 0 && version.isPresent()
                    ? new Empty(Optional.of(applied), version) : new Published(applied, version);
            case Rejected rejected -> new BusinessRejected(rejected, version);
        };
    }

    @FunctionalInterface
    private interface IntakeCall {
        ManifestIntakeReceipt run()
                throws IOException, SurveyInputException, ExecutionException, WriteFailure, InterruptedException;
    }

    private static ManifestIntakeReceipt capture(IntakeCall call) throws InterruptedException {
        try {
            return call.run();
        } catch (SurveyInputException | CharacterCodingException invalid) {
            return new FileRejected(invalid);
        } catch (IOException read) {
            return new ReadFailure(read);
        } catch (ExecutionException worker) {
            return new WorkerFailure(worker);
        } catch (WriteFailure write) {
            // The acknowledgement might have been lost after a commit. Never infer rollback or retry here.
            return new WriteUncertain(write);
        }
        // InterruptedException and unchecked programming/capability failures propagate unchanged.
    }
}
