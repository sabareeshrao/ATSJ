package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ParallelManifestIntake.*;
import com.atsj.survey.service.SurveyBatchWritePort.*;
import com.atsj.survey.service.VersionedSurveyBatchPort.*;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Set;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicReference;

public final class ConditionalParallelManifestIntakeTest {
    private static int passed;
    private static void check(boolean condition, String description) {
        if (!condition) throw new AssertionError(description);
        passed++;
        System.out.println("PASS " + description);
    }
    private static String row(String id, int count) { return id + "\t" + count + "\t100\t30\t-97"; }
    private static void put(Path p, String... rows) throws IOException {
        Files.writeString(p, ManifestImporter.HEADER + "\n" + String.join("\n", rows));
    }
    private static void waitFor(CountDownLatch latch) {
        try {
            if (!latch.await(5, TimeUnit.SECONDS)) throw new AssertionError("latch timeout");
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new AssertionError("unexpected interruption", e);
        }
    }
    private static final class RecordingPort implements VersionedSurveyBatchPort {
        final LocalSurveyBatchAdapter delegate;
        int conditionalCalls, unconditionalCalls;
        long token;
        List<Change> submitted;
        Thread publisher;
        WriteFailure failure;
        RecordingPort(BatchSurveyStore store) { delegate = new LocalSurveyBatchAdapter(store); }
        public VersionedSnapshot versionedSnapshot() { return delegate.versionedSnapshot(); }
        public Result submit(List<Change> changes) {
            unconditionalCalls++;
            return delegate.submit(changes);
        }
        public ConditionalResult submitIfVersion(long expectedVersion, List<Change> changes) throws WriteFailure {
            conditionalCalls++;
            token = expectedVersion;
            submitted = changes;
            publisher = Thread.currentThread();
            if (failure != null) throw failure;
            return delegate.submitIfVersion(expectedVersion, changes);
        }
    }

    private static void preconditions(Path path) throws Exception {
        BatchSurveyStore store = new BatchSurveyStore();
        RecordingPort port = new RecordingPort(store);
        ParallelManifestIntake intake = new ParallelManifestIntake(port, 2);
        Path missing = path.resolveSibling(path.getFileName() + ".missing");
        try {
            intake.importFileIfVersion(missing, -1);
            throw new AssertionError("negative version");
        } catch (IllegalArgumentException e) {
            check("INVALID_EXPECTED_VERSION".equals(e.getMessage()), "negative token rejected before opening file");
        }
        SurveyBatchWritePort legacy = changes -> { throw new AssertionError("unexpected legacy write"); };
        try {
            new ParallelManifestIntake(legacy, 1).importFileIfVersion(missing, 0);
            throw new AssertionError("missing capability");
        } catch (IllegalStateException e) {
            check("VERSIONED_BATCH_CAPABILITY_REQUIRED".equals(e.getMessage()), "missing optional capability rejected before file access");
        }
        try {
            intake.importFileIfVersion(missing, 0);
            throw new AssertionError("missing file");
        } catch (IOException e) { check(port.conditionalCalls == 0, "I/O error propagates without conditional publication"); }
        put(path);
        check(intake.importFile(path).equals(new NoChanges()) && port.unconditionalCalls == 0, "legacy header-only remains no write");
        check(intake.importFileIfVersion(path, 0).equals(new ConditionalSubmitted(new VersionMatched(new Applied(0, 0, 0), 0))),
                "matched conditional header-only is checked no-op");
        check(port.conditionalCalls == 1 && port.submitted.isEmpty() && port.publisher == Thread.currentThread()
                && store.versionedSnapshot().version() == 0, "empty conditional call occurs once on caller and version stays unchanged");
        store.register(ManifestRowParser.parse(row("SUR-SEED", 1)));
        check(intake.importFileIfVersion(path, 0).equals(new ConditionalSubmitted(new StaleVersion(0, 1))),
                "stale header-only returns explicit stale version");
        check(port.conditionalCalls == 2 && store.size() == 1, "stale empty call never mutates registry");
        Thread.currentThread().interrupt();
        try {
            intake.importFileIfVersion(path, 1);
            throw new AssertionError("interrupted empty intake");
        } catch (InterruptedException e) {
            check(port.conditionalCalls == 2, "interrupted header-only conditional import does not publish");
        } finally { Thread.interrupted(); }
    }

    private static void orderAndRejection(Path path) throws Exception {
        BatchSurveyStore store = new BatchSurveyStore();
        RecordingPort port = new RecordingPort(store);
        CountDownLatch entered = new CountDownLatch(2), laterDone = new CountDownLatch(1);
        List<String> completion = Collections.synchronizedList(new ArrayList<>());
        Set<Thread> workers = ConcurrentHashMap.newKeySet();
        put(path, row("SUR-A", 1), row("SUR-B", 2));
        var ordered = new ParallelManifestIntake(port, 2, line -> {
            workers.add(Thread.currentThread());
            entered.countDown();
            waitFor(entered);
            if (line.startsWith("SUR-A")) waitFor(laterDone);
            AcceptedSurvey accepted = ManifestRowParser.parse(line);
            completion.add(accepted.getId());
            if (line.startsWith("SUR-B")) laterDone.countDown();
            return accepted;
        });
        check(ordered.importFileIfVersion(path, 0).equals(new ConditionalSubmitted(new VersionMatched(new Applied(2, 0, 2), 1))),
                "matched nonempty conditional import advances exactly once");
        check(completion.equals(List.of("SUR-B", "SUR-A")), "forced reverse completion observed");
        check(port.submitted.stream().map(c -> c.survey().getId()).toList().equals(List.of("SUR-A", "SUR-B")),
                "conditional list preserves physical encounter order");
        check(port.conditionalCalls == 1 && port.unconditionalCalls == 0 && port.token == 0
                && port.publisher == Thread.currentThread() && !workers.contains(port.publisher), "exactly one caller-only conditional publication");
        for (Thread worker : workers) worker.join(5_000);
        check(workers.size() == 2 && workers.stream().noneMatch(Thread::isAlive), "workers terminated before completed request");
        try { port.submitted.clear(); throw new AssertionError("mutable commands"); }
        catch (UnsupportedOperationException e) { check(true, "conditional command list immutable"); }
        var regular = new ParallelManifestIntake(port, 2);
        put(path, row("SUR-C", 1), row("SUR-A", 3));
        check(regular.importFileIfVersion(path, 1).equals(new ConditionalSubmitted(new VersionMatched(
                new Rejected(1, "SUR-A", Reason.ALREADY_REGISTERED), 1))), "matched business failure preserves exact index and committed version");
        check(store.find("SUR-C") == null && store.versionedSnapshot().version() == 1, "matched rejection publishes no prefix or generation");
        check(regular.importFileIfVersion(path, 0).equals(new ConditionalSubmitted(new StaleVersion(0, 1))),
                "stale precedes store-level duplicate check");
        CountDownLatch laterInvalid = new CountDownLatch(1);
        put(path, row("SUR-C", 0), "bad-columns");
        var invalid = new ParallelManifestIntake(port, 2, line -> {
            if (line.startsWith("SUR-C")) waitFor(laterInvalid);
            try { return ManifestRowParser.parse(line); }
            finally { if (line.equals("bad-columns")) laterInvalid.countDown(); }
        });
        check(invalid.importFileIfVersion(path, 0).equals(new InvalidRow(2, "INVALID_COUNT")),
                "earliest physical-line error precedes stale check despite reverse completion");
        check(port.conditionalCalls == 3 && store.size() == 2, "invalid rows never contact conditional port");
        Files.writeString(path, "wrong-header\n");
        try { regular.importFileIfVersion(path, 0); throw new AssertionError("header failure"); }
        catch (SurveyInputException e) {
            check("INVALID_MANIFEST_HEADER".equals(e.getCode()) && port.conditionalCalls == 3, "invalid header before stale check");
        }
        Files.write(path, new byte[65_537]);
        try { regular.importFileIfVersion(path, 1); throw new AssertionError("byte cap"); }
        catch (SurveyInputException e) {
            check("MANIFEST_BYTE_LIMIT".equals(e.getCode()) && port.conditionalCalls == 3, "existing file cap before worker or write");
        }
        put(path, row("SUR-C", 3));
        check(regular.importFile(path).equals(new Submitted(new Applied(1, 0, 3)))
                && port.unconditionalCalls == 1 && port.versionedSnapshot().version() == 2, "legacy nonempty import remains independently compatible");
    }

    private static void competingCommit(Path path) throws Exception {
        BatchSurveyStore store = new BatchSurveyStore();
        RecordingPort port = new RecordingPort(store);
        long expected = port.versionedSnapshot().version();
        CountDownLatch parsing = new CountDownLatch(1), resume = new CountDownLatch(1);
        put(path, row("SUR-NEW", 2), row("SUR-NEXT", 3));
        var intake = new ParallelManifestIntake(port, 1, line -> {
            parsing.countDown();
            waitFor(resume);
            return ManifestRowParser.parse(line);
        });
        try (var caller = Executors.newSingleThreadExecutor()) {
            var pending = caller.submit(() -> intake.importFileIfVersion(path, expected));
            try {
                waitFor(parsing);
                check(store.register(ManifestRowParser.parse(row("SUR-OTHER", 1))), "competing writer commits while parsing is paused");
                check(port.versionedSnapshot().version() == 1, "competing commit advanced observed token");
            } finally { resume.countDown(); }
            check(pending.get(5, TimeUnit.SECONDS).equals(new ConditionalSubmitted(new StaleVersion(0, 1))),
                    "conditional import rejects stale token after parsing");
        }
        check(port.conditionalCalls == 1 && port.unconditionalCalls == 0, "conflict reported once without automatic retry");
        check(store.versionedSnapshot().version() == 1 && store.snapshot().stream().map(AcceptedSurvey::getId).toList().equals(List.of("SUR-OTHER")),
                "no stale prefix, no version advance, competing commit retained");
        long refreshed = port.versionedSnapshot().version();
        check(intake.importFileIfVersion(path, refreshed).equals(new ConditionalSubmitted(new VersionMatched(new Applied(2, 0, 3), 2))),
                "explicit refreshed decision publishes batch at next generation");
        check(store.snapshot().stream().map(AcceptedSurvey::getId).toList().equals(List.of("SUR-OTHER", "SUR-NEW", "SUR-NEXT")),
                "ordered final IDs retain competing commit");
    }

    private static void failures(Path path) throws Exception {
        BatchSurveyStore store = new BatchSurveyStore();
        RecordingPort port = new RecordingPort(store);
        put(path, row("SUR-Z", 1));
        var bug = new IllegalStateException("PARSER_BROKEN");
        try {
            new ParallelManifestIntake(port, 1, line -> { throw bug; }).importFileIfVersion(path, 0);
            throw new AssertionError("worker failure");
        } catch (ExecutionException e) {
            check(e.getCause() == bug && port.conditionalCalls == 0, "unexpected worker failure preserved without write");
        }
        CountDownLatch started = new CountDownLatch(1), stopped = new CountDownLatch(1);
        AtomicReference<Throwable> result = new AtomicReference<>();
        var intake = new ParallelManifestIntake(port, 1, line -> {
            started.countDown();
            try { new CountDownLatch(1).await(); throw new AssertionError("not cancelled"); }
            catch (InterruptedException e) { throw new AssertionError("worker cancelled", e); }
            finally { stopped.countDown(); }
        });
        Thread caller = new Thread(() -> {
            try { intake.importFileIfVersion(path, 0); result.set(new AssertionError("no interruption")); }
            catch (Throwable error) { result.set(error); }
        });
        caller.start();
        try { waitFor(started); }
        finally { caller.interrupt(); caller.join(5_000); }
        check(!caller.isAlive() && stopped.getCount() == 0 && result.get() instanceof InterruptedException,
                "interrupted caller cancels and awaits worker");
        check(port.conditionalCalls == 0 && store.size() == 0, "interruption does not publish");
        port.failure = new WriteFailure("WRITE_UNCERTAIN", new IOException("unavailable"));
        try { new ParallelManifestIntake(port, 1).importFileIfVersion(path, 0); throw new AssertionError("write failure"); }
        catch (WriteFailure e) {
            check(e == port.failure && port.conditionalCalls == 1 && port.unconditionalCalls == 0,
                    "checked write failure propagated by identity without retry");
        }
    }

    public static void main(String[] args) throws Exception {
        Path path = Files.createTempFile("atsj-conditional-", ".tsv");
        try {
            preconditions(path);
            orderAndRejection(path);
            competingCommit(path);
            failures(path);
        } finally { Files.delete(path); }
        check(!Files.exists(path), "temporary manifest removed");
        System.out.println(passed + " checks passed");
    }
}
