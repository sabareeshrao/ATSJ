package com.atsj.survey.service;

import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestIntakeReceipt.*;
import com.atsj.survey.service.ParallelManifestIntake.InvalidRow;
import com.atsj.survey.service.SurveyBatchWritePort.*;
import com.atsj.survey.service.VersionedSurveyBatchPort.*;
import java.io.IOException;
import java.nio.charset.CharacterCodingException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.Optional;
import java.util.OptionalLong;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;

public final class ManifestIntakeReceiptTest {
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
    private static void rendered(ManifestIntakeReceipt receipt, String expected) {
        String actual = ManifestIntakeReceiptText.format(receipt);
        check(actual.equals(expected), "exact receipt: " + actual);
    }
    private static void noPublication(ManifestIntakeReceipt receipt) {
        check(receipt.publication() == Publication.NO_PUBLICATION
                && receipt.committedInserts().orElseThrow() == 0, "known zero committed inserts");
    }
    private static ManifestIntakeService service(SurveyBatchWritePort port) {
        return new ManifestIntakeService(new ParallelManifestIntake(port, 2));
    }

    private static void successAndConflicts(Path p) throws Exception {
        BatchSurveyStore store = new BatchSurveyStore();
        var service = service(new LocalSurveyBatchAdapter(store));
        put(p);
        var empty = service.importFile(p);
        check(empty instanceof Empty e && e.result().isEmpty() && e.observedVersion().isEmpty(),
                "legacy header-only carries no store result or version");
        noPublication(empty);
        check(empty.registryTotal().isEmpty(), "legacy header-only total unknown");
        rendered(empty, "status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN version=UNKNOWN");

        var checked = service.importFileIfVersion(p, 0);
        check(checked instanceof Empty e && e.result().orElseThrow().equals(new Applied(0, 0, 0))
                && e.observedVersion().orElseThrow() == 0, "conditional header-only carries actual result and version");
        rendered(checked, "status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=0 version=0");

        put(p, row("SUR-A", 1), row("SUR-B", 2));
        var applied = service.importFileIfVersion(p, 0);
        check(applied instanceof Published a && a.result().equals(new Applied(2, 0, 2))
                && a.observedVersion().orElseThrow() == 1, "conditional applied counts and version preserved");
        check(applied.publication() == Publication.COMMITTED && applied.committedInserts().orElseThrow() == 2
                && applied.registryTotal().orElseThrow() == 2, "exact committed inserts and registry total");
        rendered(applied, "status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=2 version=1");

        put(p, row("SUR-C", 3));
        var legacy = service.importFile(p);
        check(legacy instanceof Published a && a.result().equals(new Applied(1, 0, 3))
                && a.observedVersion().isEmpty(), "legacy applied preserves counts without imputing version");
        rendered(legacy, "status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=3 version=UNKNOWN");

        put(p, row("SUR-D", 4), row("SUR-A", 1));
        var rejected = service.importFileIfVersion(p, 2);
        check(rejected instanceof BusinessRejected b && b.result().equals(new Rejected(1, "SUR-A", Reason.ALREADY_REGISTERED))
                && b.physicalLine() == 3 && b.observedVersion().orElseThrow() == 2, "command index maps to physical line 3, original typed rejection retained");
        noPublication(rejected);
        check(rejected.registryTotal().isEmpty() && store.find("SUR-D") == null && store.versionedSnapshot().version() == 2,
                "business rejection has no prefix and no invented total");
        rendered(rejected, "status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=3 reason=ALREADY_REGISTERED id=\"SUR-A\" version=2");

        var legacyRejected = service.importFile(p);
        check(legacyRejected instanceof BusinessRejected b && b.observedVersion().isEmpty() && b.physicalLine() == 3,
                "legacy business rejection has physical line but no version");
        var stale = service.importFileIfVersion(p, 1);
        check(stale instanceof Stale s && s.result().equals(new StaleVersion(1, 2)), "stale expected and actual retained");
        noPublication(stale);
        rendered(stale, "status=STALE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN expectedVersion=1 actualVersion=2 action=REFRESH_AND_DECIDE");

        put(p, row("SUR-D", 1), row("SUR-BAD", 0));
        var bad = service.importFileIfVersion(p, 1);
        check(bad instanceof RowRejected r && r.result().equals(new InvalidRow(3, "INVALID_COUNT")),
                "physical row validation wins before stale");
        noPublication(bad);
        check(store.find("SUR-D") == null && store.size() == 3 && bad.registryTotal().isEmpty(),
                "invalid file row publishes no prefix; total absent");
        rendered(bad, "status=ROW_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=3 code=\"INVALID_COUNT\"");

        put(p);
        var staleEmpty = service.importFileIfVersion(p, 1);
        check(staleEmpty instanceof Stale && store.versionedSnapshot().version() == 2, "stale empty remains conflict, not empty success");
        var matchedEmpty = service.importFileIfVersion(p, 2);
        rendered(matchedEmpty, "status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=3 version=2");
    }

    private static void fileAndWorkerFailures(Path p) throws Exception {
        AtomicInteger calls = new AtomicInteger();
        SurveyBatchWritePort writer = changes -> { calls.incrementAndGet(); throw new AssertionError("should not publish"); };
        var service = service(writer);
        Files.writeString(p, "bad-header\n");
        var badHeader = service.importFile(p);
        check(badHeader instanceof FileRejected f && f.cause() instanceof SurveyInputException
                && f.code().equals("INVALID_MANIFEST_HEADER"), "file contract rejection preserves cause");
        rendered(badHeader, "status=FILE_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code=\"INVALID_MANIFEST_HEADER\"");
        Files.write(p, new byte[] {(byte) 0xc3});
        var encoding = service.importFile(p);
        check(encoding instanceof FileRejected f && f.cause() instanceof CharacterCodingException && f.code().equals("INVALID_UTF8"),
                "malformed UTF-8 classified as input rather than read outage");
        rendered(encoding, "status=FILE_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code=\"INVALID_UTF8\"");
        Files.write(p, new byte[65_537]);
        var limit = service.importFile(p);
        check(limit instanceof FileRejected f && f.code().equals("MANIFEST_BYTE_LIMIT"), "reader bound preserved as file rejection");
        var missing = service.importFile(p.resolveSibling(p.getFileName() + ".missing"));
        check(missing instanceof ReadFailure r && r.cause() instanceof IOException, "file I/O outage distinct from invalid input");
        rendered(missing, "status=READ_FAILURE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code=FILE_IO_FAILURE");

        put(p, row("SUR-X", 1));
        var fault = new IllegalStateException("internal-path-secret");
        var worker = new ManifestIntakeService(new ParallelManifestIntake(writer, 1, text -> { throw fault; })).importFile(p);
        check(worker instanceof WorkerFailure w && w.cause().getCause() == fault, "worker cause preserved without false row rejection");
        rendered(worker, "status=WORKER_FAILURE publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN code=WORKER_EXECUTION_FAILURE");
        check(calls.get() == 0, "invalid files and failed worker never contact writer");
        try { service.importFileIfVersion(p, 0); throw new AssertionError("missing capability"); }
        catch (IllegalStateException e) { check(e.getMessage().equals("VERSIONED_BATCH_CAPABILITY_REQUIRED"), "capability/configuration failure propagates"); }
        try { service.importFileIfVersion(p, -1); throw new AssertionError("negative token"); }
        catch (IllegalArgumentException e) { check(e.getMessage().equals("INVALID_EXPECTED_VERSION"), "caller contract error propagates"); }
    }

    private static void uncertainAcknowledgement(Path p) throws Exception {
        BatchSurveyStore store = new BatchSurveyStore();
        LocalSurveyBatchAdapter delegate = new LocalSurveyBatchAdapter(store);
        AtomicInteger calls = new AtomicInteger();
        WriteFailure failure = new WriteFailure("ACK_LOST secret-path", new IOException("sensitive transport details"));
        VersionedSurveyBatchPort unreliable = new VersionedSurveyBatchPort() {
            public VersionedSnapshot versionedSnapshot() { return delegate.versionedSnapshot(); }
            public Result submit(java.util.List<Change> changes) throws WriteFailure {
                calls.incrementAndGet();
                delegate.submit(changes);
                throw failure;
            }
            public ConditionalResult submitIfVersion(long expected, java.util.List<Change> changes) throws WriteFailure {
                calls.incrementAndGet();
                delegate.submitIfVersion(expected, changes);
                throw failure;
            }
        };
        put(p, row("SUR-ACK", 1));
        var receipt = service(unreliable).importFileIfVersion(p, 0);
        check(receipt instanceof WriteUncertain w && w.cause() == failure, "conditional write exception identity retained");
        check(receipt.publication() == Publication.UNKNOWN && receipt.committedInserts().isEmpty() && receipt.registryTotal().isEmpty(),
                "uncertain acknowledgement makes counts absent, not zero");
        check(calls.get() == 1 && store.find("SUR-ACK") != null && store.versionedSnapshot().version() == 1,
                "real committed row survives lost acknowledgement, no retry");
        rendered(receipt, "status=WRITE_UNCERTAIN publication=UNKNOWN committedInserts=UNKNOWN registryTotal=UNKNOWN action=RECONCILE_BEFORE_RETRY");
        put(p, row("SUR-ACK2", 2));
        var second = service(unreliable).importFile(p);
        check(second instanceof WriteUncertain w && w.cause() == failure && calls.get() == 2 && store.size() == 2,
                "legacy write uncertainty classified consistently without retry");

        AtomicInteger beforeCommitCalls = new AtomicInteger();
        var before = service(changes -> { beforeCommitCalls.incrementAndGet(); throw failure; }).importFile(p);
        check(before instanceof WriteUncertain w && w.cause() == failure && beforeCommitCalls.get() == 1
                && before.committedInserts().isEmpty(), "before-commit exception also unknown to caller");
    }

    private static void interruption(Path p) throws Exception {
        AtomicInteger calls = new AtomicInteger();
        CountDownLatch started = new CountDownLatch(1), stopped = new CountDownLatch(1);
        var service = new ManifestIntakeService(new ParallelManifestIntake(changes -> {
            calls.incrementAndGet(); throw new AssertionError("unexpected write");
        }, 1, row -> {
            started.countDown();
            try { new CountDownLatch(1).await(); throw new AssertionError("not cancelled"); }
            catch (InterruptedException e) { throw new AssertionError("worker cancelled", e); }
            finally { stopped.countDown(); }
        }));
        put(p, row("SUR-I", 1));
        AtomicReference<Throwable> result = new AtomicReference<>();
        Thread caller = new Thread(() -> {
            try { service.importFile(p); result.set(new AssertionError("interruption swallowed")); }
            catch (Throwable e) { result.set(e); }
        });
        caller.start();
        try {
            if (!started.await(5, TimeUnit.SECONDS)) throw new AssertionError("worker start timeout");
        } finally { caller.interrupt(); caller.join(5_000); }
        check(!caller.isAlive() && stopped.getCount() == 0 && result.get() instanceof InterruptedException
                && calls.get() == 0, "caller interruption propagates, worker terminates, no publication");
    }

    private static void formatAndInvariants() {
        String id = "one \"quoted\" \\ path" + (char) 27 + (char) 0x2028 + "\n";
        var rejected = new BusinessRejected(new Rejected(255, id, Reason.REPEATED_BATCH_ID), OptionalLong.empty());
        String expected = "status=BUSINESS_REJECTED publication=NO_PUBLICATION committedInserts=0 registryTotal=UNKNOWN line=257 reason=REPEATED_BATCH_ID id=\"one \\\"quoted\\\" \\\\ path\\u001b\\u2028\\u000a\" version=UNKNOWN";
        Locale previous = Locale.getDefault();
        try {
            Locale.setDefault(Locale.forLanguageTag("ar-EG"));
            rendered(rejected, expected);
            Locale.setDefault(Locale.forLanguageTag("tr-TR"));
            rendered(rejected, expected);
        } finally { Locale.setDefault(previous); }
        check(ManifestIntakeReceiptText.format(rejected).lines().count() == 1, "control and separator escaping prevents extra log lines");
        try { new Published(new Applied(1, 1, 2), OptionalLong.empty()); throw new AssertionError("invalid count"); }
        catch (IllegalArgumentException e) { check(e.getMessage().equals("RECEIPT_INVALID_APPLIED_COUNTS"), "insert-only receipt rejects impossible replacement count"); }
        try { new BusinessRejected(new Rejected(256, "X", Reason.ALREADY_REGISTERED), OptionalLong.empty()); throw new AssertionError("invalid index"); }
        catch (IllegalArgumentException e) { check(e.getMessage().equals("RECEIPT_INVALID_INDEX"), "out-of-bound command index rejected"); }
        try { new Empty(Optional.empty(), OptionalLong.of(1)); throw new AssertionError("empty version mismatch"); }
        catch (IllegalArgumentException e) { check(e.getMessage().equals("RECEIPT_EMPTY_VERSION_MISMATCH"), "empty receipt cannot invent version"); }
        try { new Stale(new StaleVersion(2, 2)); throw new AssertionError("equal stale"); }
        catch (IllegalArgumentException e) { check(e.getMessage().equals("RECEIPT_INVALID_STALE_VERSION"), "equal versions cannot be stale"); }
    }

    public static void main(String[] args) throws Exception {
        Path path = Files.createTempFile("atsj-receipt-", ".tsv");
        try {
            successAndConflicts(path);
            fileAndWorkerFailures(path);
            uncertainAcknowledgement(path);
            interruption(path);
            formatAndInvariants();
        } finally { Files.delete(path); }
        check(!Files.exists(path), "temporary manifest removed");
        System.out.println(passed + " checks passed");
    }
}
