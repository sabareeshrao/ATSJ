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
    public record InvalidRow(int line, String code) implements Outcome {}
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
        List<String> rows = BoundedManifestReader.read(path);
        if (rows.isEmpty()) return new NoChanges();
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
        // close() can restore an interrupt received during shutdown; never publish then.
        if (Thread.interrupted()) throw new InterruptedException("MANIFEST_INTAKE_INTERRUPTED");
        return new Submitted(writer.submit(List.copyOf(commands)));
    }
}
