package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.SurveyBatchWritePort.Change;
import com.atsj.survey.service.SurveyBatchWritePort.Operation;
import com.atsj.survey.service.SurveyBatchWritePort.Result;
import com.atsj.survey.service.SurveyBatchWritePort.WriteFailure;
import java.io.IOException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

/** Bounded local file intake: independent workers parse; the caller alone publishes. */
public final class ParallelManifestIntake {
    public sealed interface Outcome permits InvalidRow, NoChanges, Submitted {}
    public sealed interface ConditionalOutcome permits InvalidRow, ConditionalSubmitted {}
    private sealed interface Preparation permits InvalidRow, PreparedChanges {}
    public record InvalidRow(int line, String code) implements Outcome, ConditionalOutcome, Preparation {}
    public record ConditionalSubmitted(VersionedSurveyBatchPort.ConditionalResult result)
            implements ConditionalOutcome {
        public ConditionalSubmitted { Objects.requireNonNull(result, "MISSING_CONDITIONAL_RESULT"); }
    }
    private record PreparedChanges(List<Change> commands) implements Preparation {
        private PreparedChanges { commands = List.copyOf(commands); }
    }
    public record NoChanges() implements Outcome {}
    public record Submitted(Result result) implements Outcome {
        public Submitted { Objects.requireNonNull(result, "MISSING_WRITE_RESULT"); }
    }

    @FunctionalInterface
    interface Parser { AcceptedSurvey parse(String row) throws SurveyInputException; }

    private final SurveyBatchWritePort writer;
    private final Parser parser;
    private final int workers;

    public ParallelManifestIntake(SurveyBatchWritePort writer, int workers) {
        this(writer, workers, ManifestRowParser::parse);
    }

    ParallelManifestIntake(SurveyBatchWritePort writer, int workers, Parser parser) {
        if (workers < 1 || workers > 4) throw new IllegalArgumentException("INVALID_WORKER_COUNT");
        this.writer = Objects.requireNonNull(writer, "MISSING_BATCH_WRITER");
        this.parser = Objects.requireNonNull(parser, "MISSING_PARSER");
        this.workers = workers;
    }

    public Outcome importFile(Path path)
            throws IOException, SurveyInputException, InterruptedException, ExecutionException, WriteFailure {
        return switch (prepare(path)) {
            case InvalidRow invalid -> invalid;
            case PreparedChanges prepared -> {
                if (prepared.commands().isEmpty()) yield new NoChanges();
                requireNotInterrupted();
                yield new Submitted(writer.submit(prepared.commands()));
            }
        };
    }

    /**
     * Validate the file first, then conditionally publish exactly once on the caller thread.
     * Header-only input checks the token with an empty batch; stale is never silently ignored.
     */
    public ConditionalOutcome importFileIfVersion(Path path, long expectedVersion)
            throws IOException, SurveyInputException, InterruptedException, ExecutionException, WriteFailure {
        if (expectedVersion < 0) throw new IllegalArgumentException("INVALID_EXPECTED_VERSION");
        if (!(writer instanceof VersionedSurveyBatchPort versioned))
            throw new IllegalStateException("VERSIONED_BATCH_CAPABILITY_REQUIRED");
        return switch (prepare(path)) {
            case InvalidRow invalid -> invalid;
            case PreparedChanges prepared -> {
                requireNotInterrupted();
                yield new ConditionalSubmitted(versioned.submitIfVersion(expectedVersion, prepared.commands()));
            }
        };
    }

    // Neither preparation nor any worker can submit to the port.
    private Preparation prepare(Path path)
            throws IOException, SurveyInputException, InterruptedException, ExecutionException {
        List<String> rows = BoundedManifestReader.read(path);
        if (rows.isEmpty()) return new PreparedChanges(List.of());
        List<Change> commands = new ArrayList<>(rows.size());
        // This private pool has at most 4 workers and at most 256 submitted tasks per invocation.
        try (ExecutorService pool = Executors.newFixedThreadPool(workers)) {
            List<Future<AcceptedSurvey>> pending = new ArrayList<>(rows.size());
            try {
                for (String row : rows) pending.add(pool.submit(() -> parser.parse(row)));
                // Traverse futures in submission order, not completion order.
                for (int i = 0; i < pending.size(); i++) {
                    final AcceptedSurvey accepted;
                    try {
                        accepted = pending.get(i).get();
                    } catch (ExecutionException failure) {
                        if (failure.getCause() instanceof SurveyInputException invalid)
                            return new InvalidRow(i + 2, invalid.getCode());
                        throw failure;
                    }
                    commands.add(new Change(Operation.INSERT, accepted));
                }
            } finally {
                // Interrupt unfinished work on rejection, failure or caller interruption.
                // The bounded production parser is finite and side-effect free.
                for (Future<?> future : pending) if (!future.isDone()) future.cancel(true);
            }
        }
        return new PreparedChanges(commands);
    }

    private static void requireNotInterrupted() throws InterruptedException {
        // close() can restore an interrupt received during shutdown; never publish then.
        if (Thread.interrupted()) throw new InterruptedException("MANIFEST_INTAKE_INTERRUPTED");
    }
}
