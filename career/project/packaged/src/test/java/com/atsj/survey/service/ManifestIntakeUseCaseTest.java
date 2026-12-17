package com.atsj.survey.service;

import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestIntakeReceipt.*;
import com.atsj.survey.service.ManifestIntakeResult.Status;
import com.atsj.survey.service.ManifestIntakeResult.Action;
import com.atsj.survey.service.SurveyBatchWritePort.*;
import com.atsj.survey.service.VersionedSurveyBatchPort.*;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Optional;
import java.util.OptionalInt;
import java.util.OptionalLong;
import java.util.concurrent.atomic.AtomicInteger;

public final class ManifestIntakeUseCaseTest {
    private static int passed;
    private static void check(boolean ok, String name) {
        if (!ok) throw new AssertionError(name);
        passed++;
        System.out.println("PASS " + name);
    }
    private static void rejected(Runnable call, String code) {
        try {
            call.run();
            throw new AssertionError("accepted invalid request");
        } catch (IllegalArgumentException invalid) {
            check(code.equals(invalid.getMessage()), "request validation: " + code);
        }
    }

    private static void requestCases(Path file) {
        rejected(() -> new ManifestIntakeRequest(null, 0), "INVALID_MANIFEST_PATH");
        rejected(() -> new ManifestIntakeRequest(Path.of(""), 0), "INVALID_MANIFEST_PATH");
        rejected(() -> new ManifestIntakeRequest(Path.of("  "), 0), "INVALID_MANIFEST_PATH");
        rejected(() -> new ManifestIntakeRequest(file, -1), "INVALID_EXPECTED_VERSION");
        check(new ManifestIntakeRequest(file, Long.MAX_VALUE).expectedVersion() == Long.MAX_VALUE, "maximum valid expected version");
        check(new ManifestIntakeRequest(Path.of("a/../b"), 0).path().equals(Path.of("a/../b")), "request preserves caller path; no implicit normalization");
    }
    private static void put(Path file, String... rows) throws IOException {
        Files.writeString(file, ManifestImporter.HEADER + "\n" + String.join("\n", rows));
    }
    private static String row(String id, int count) { return id + "\t" + count + "\t100\t30\t-97"; }

    private static void localCases(Path file) throws Exception {
        var session = ManifestIntakeComposition.local(ManifestIntakeSettings.defaults());
        check(session.snapshot().version() == 0, "request rejection leaves initial store version zero");
        put(file, row("SUR-A", 1));
        var applied = session.execute(new ManifestIntakeRequest(file, 0));
        check(applied.status() == Status.APPLIED && applied.publication() == ManifestIntakeResult.Publication.COMMITTED
                && applied.committedInserts().equals(OptionalInt.of(1)) && applied.registryTotal().equals(OptionalInt.of(1))
                && applied.detail().equals(new ManifestIntakeResult.Version(OptionalLong.of(1))), "applied projection carries known counts and observed version");
        var stale = session.execute(new ManifestIntakeRequest(file, 0));
        check(stale.status() == Status.STALE && stale.detail().equals(new ManifestIntakeResult.Conflict(0, 1))
                && stale.action() == Action.REFRESH_AND_DECIDE && stale.committedInserts().orElseThrow() == 0
                && stale.registryTotal().isEmpty(), "stale retains expected/actual and explicit refresh action");
        put(file);
        var empty = session.execute(new ManifestIntakeRequest(file, 1));
        check(empty.status() == Status.EMPTY && empty.detail().equals(new ManifestIntakeResult.Version(OptionalLong.of(1)))
                && empty.registryTotal().orElseThrow() == 1, "checked empty carries known total and unchanged version");
        check(session.execute(new ManifestIntakeRequest(file, 0)).status() == Status.STALE, "stale empty not collapsed into success");
        put(file, row("SUR-B", 1), row("SUR-A", 1));
        var duplicate = session.execute(new ManifestIntakeRequest(file, 1));
        check(duplicate.status() == Status.BUSINESS_REJECTED
                && duplicate.detail().equals(new ManifestIntakeResult.Business(3, "ALREADY_REGISTERED", "SUR-A", OptionalLong.of(1))),
                "business diagnostic maps original command index to physical row");
        check(session.snapshot().version() == 1 && session.snapshot().surveys().size() == 1, "business rejection publishes no prefix");
        put(file, row("SUR-B", 1), row("SUR-C", 0));
        var invalid = session.execute(new ManifestIntakeRequest(file, 0));
        check(invalid.status() == Status.ROW_REJECTED
                && invalid.detail().equals(new ManifestIntakeResult.Row(3, "INVALID_COUNT")), "invalid row retains precedence and exact physical line");
        Files.writeString(file, "bad header");
        var bad = session.execute(new ManifestIntakeRequest(file, 1));
        check(bad.status() == Status.FILE_REJECTED && bad.detail().equals(new ManifestIntakeResult.FileCode("INVALID_MANIFEST_HEADER")), "file-level validation code only");
        Files.delete(file);
        var missing = session.execute(new ManifestIntakeRequest(file, 1));
        check(missing.status() == Status.READ_FAILURE
                && missing.detail().equals(new ManifestIntakeResult.InfrastructureCode("FILE_IO_FAILURE")), "missing file classified without path or exception payload");
        check(!ManifestIntakeReceiptText.formatResult(missing).contains(file.toString()), "format excludes filesystem path");
        check(session.snapshot().version() == 1 && session.snapshot().surveys().size() == 1, "all known failures preserve state");
    }

    private static void allReceiptMappings() {
        var legacyEmpty = new Empty(Optional.empty(), OptionalLong.empty());
        var legacyResult = ManifestIntakeResult.fromReceipt(legacyEmpty);
        check(legacyResult.status() == Status.EMPTY && legacyResult.registryTotal().isEmpty()
                && legacyResult.detail().equals(new ManifestIntakeResult.Version(OptionalLong.empty())), "legacy empty retains unknown total and version");
        var file = new FileRejected(new SurveyInputException("SAFE_CODE", new IOException("private payload")));
        var safe = ManifestIntakeResult.fromReceipt(file);
        check(safe.detail().equals(new ManifestIntakeResult.FileCode("SAFE_CODE"))
                && !ManifestIntakeReceiptText.formatResult(safe).contains("private payload"), "application projection excludes original failure cause");
        var read = ManifestIntakeResult.fromReceipt(new ReadFailure(new IOException("private path")));
        check(read.status() == Status.READ_FAILURE && read.action() == Action.NONE
                && read.publication() == ManifestIntakeResult.Publication.NO_PUBLICATION, "known read failure has no automatic recovery action");
        var worker = ManifestIntakeResult.fromReceipt(new WorkerFailure(new java.util.concurrent.ExecutionException(new IOException("private"))));
        check(worker.status() == Status.WORKER_FAILURE
                && worker.detail().equals(new ManifestIntakeResult.InfrastructureCode("WORKER_EXECUTION_FAILURE")), "worker diagnostic remains distinct");
        var uncertain = ManifestIntakeResult.fromReceipt(new WriteUncertain(new WriteFailure("private", new IOException())));
        check(uncertain.status() == Status.WRITE_UNCERTAIN && uncertain.publication() == ManifestIntakeResult.Publication.UNKNOWN
                && uncertain.committedInserts().isEmpty() && uncertain.registryTotal().isEmpty()
                && uncertain.detail() instanceof ManifestIntakeResult.NoDetail && uncertain.action() == Action.RECONCILE_BEFORE_RETRY,
                "uncertain result preserves unknown counts and reconciliation action");
        check(ManifestIntakeReceiptText.formatResult(uncertain).equals("status=WRITE_UNCERTAIN publication=UNKNOWN committedInserts=UNKNOWN registryTotal=UNKNOWN action=RECONCILE_BEFORE_RETRY"), "exact legacy uncertainty text");
    }

    private static void boundaryFailures(Path file) throws Exception {
        put(file, row("SUR-B", 2));
        var store = new BatchSurveyStore();
        var real = new LocalSurveyBatchAdapter(store);
        var calls = new AtomicInteger();
        VersionedSurveyBatchPort lost = new VersionedSurveyBatchPort() {
            public Result submit(List<Change> changes) { throw new AssertionError("unexpected unconditional call"); }
            public VersionedSnapshot versionedSnapshot() { return real.versionedSnapshot(); }
            public ConditionalResult submitIfVersion(long expected, List<Change> changes) throws WriteFailure {
                calls.incrementAndGet();
                real.submitIfVersion(expected, changes);
                throw new WriteFailure("ACK_LOST", new IOException("private"));
            }
        };
        var session = ManifestIntakeComposition.withPort(ManifestIntakeSettings.defaults(), lost);
        var uncertain = session.execute(new ManifestIntakeRequest(file, 0));
        check(uncertain.status() == Status.WRITE_UNCERTAIN && uncertain.committedInserts().isEmpty()
                && calls.get() == 1 && store.size() == 1 && store.versionedSnapshot().version() == 1, "real commit then lost acknowledgement maps once without retry");
        var workerService = new ManifestIntakeUseCase(new ManifestIntakeService(new ParallelManifestIntake(lost, 1,
                row -> { throw new IllegalStateException("private worker cause"); })));
        var worker = workerService.execute(new ManifestIntakeRequest(file, 1));
        check(worker.status() == Status.WORKER_FAILURE && calls.get() == 1, "actual worker failure maps without publication");
        put(file);
        var request = new ManifestIntakeRequest(file, 1);
        Thread.currentThread().interrupt();
        try {
            session.execute(request);
            throw new AssertionError("interrupt swallowed");
        } catch (InterruptedException expected) {
            check(calls.get() == 1 && store.size() == 1, "interruption propagates instead of becoming application result");
        } finally {
            Thread.interrupted();
        }
        try {
            session.execute(null);
            throw new AssertionError("null request accepted");
        } catch (NullPointerException ex) {
            check("request".equals(ex.getMessage()) && calls.get() == 1, "null request rejected before invocation");
        }
    }
    public static void main(String[] args) throws Exception {
        Path file = Files.createTempFile("atsj-request-test", ".tsv");
        try {
            requestCases(file);
            localCases(file);
            allReceiptMappings();
            boundaryFailures(file);
        } finally {
            Files.deleteIfExists(file);
        }
        System.out.println(passed + " checks passed");
    }
}
