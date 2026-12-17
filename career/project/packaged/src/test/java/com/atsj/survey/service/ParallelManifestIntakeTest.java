package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ParallelManifestIntake.*;
import com.atsj.survey.service.SurveyBatchWritePort.*;
import java.io.*;
import java.nio.charset.*;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public final class ParallelManifestIntakeTest {
    private static int passed;
    private static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
        passed++;
    }
    private static final String HEADER = ManifestImporter.HEADER + "\n";
    private static String row(String id, int count) { return id + "\t" + count + "\t100\t30\t-97"; }
    private static byte[] bytes(String s) { return s.getBytes(StandardCharsets.UTF_8); }
    private static final class Owned extends ByteArrayInputStream {
        boolean closed;
        Owned(byte[] bytes) { super(bytes); }
        @Override public void close() { closed = true; }
    }
    private static final class Recorder implements SurveyBatchWritePort {
        int calls;
        Thread caller;
        List<Change> commands;
        WriteFailure failure;
        public Result submit(List<Change> changes) throws WriteFailure {
            calls++; caller = Thread.currentThread(); commands = changes;
            if (failure != null) throw failure;
            return new Applied(changes.size(), 0, changes.size());
        }
    }
    private static void reject(Owned input, String code) throws Exception {
        try { BoundedManifestReader.readOwned(input); throw new AssertionError(code); }
        catch (SurveyInputException e) { check(code.equals(e.getCode()), code); }
        check(input.closed, "rejected stream closed");
    }
    private static void readerChecks() throws Exception {
        Owned valid = new Owned(bytes(HEADER + row("SUR-A", 2) + "\r\n" + row("SUR-B", 3)));
        check(BoundedManifestReader.readOwned(valid).size() == 2, "CRLF and no final newline");
        check(valid.closed, "successful stream closed");
        reject(new Owned(bytes("wrong\n")), "INVALID_MANIFEST_HEADER");
        reject(new Owned(new byte[BoundedManifestReader.MAX_BYTES + 1]), "MANIFEST_BYTE_LIMIT");
        reject(new Owned(bytes(HEADER + "x".repeat(513))), "MANIFEST_LINE_LIMIT");
        reject(new Owned(bytes(HEADER + "x\n".repeat(257))), "MANIFEST_ROW_LIMIT");
        byte[] malformed = Arrays.copyOf(bytes(HEADER), HEADER.length() + 1);
        malformed[malformed.length - 1] = (byte) 0xc3;
        Owned badUtf8 = new Owned(malformed);
        try { BoundedManifestReader.readOwned(badUtf8); throw new AssertionError("malformed UTF-8"); }
        catch (CharacterCodingException e) { check(badUtf8.closed, "invalid UTF-8 and closed"); }
        String exact = HEADER + "x".repeat(512) + "\n" + "a\n".repeat(255);
        List<String> rows = BoundedManifestReader.readOwned(new Owned(bytes(exact)));
        check(rows.size() == 256 && rows.getFirst().length() == 512, "exact row and line limits");
        String pad = HEADER + ("x".repeat(511) + "\n").repeat(127);
        String exactBytes = pad + "x".repeat(65_536 - pad.length());
        check(BoundedManifestReader.readOwned(new Owned(bytes(exactBytes))).size() == 128, "exact byte cap accepted");
        InputStream closeBroken = new ByteArrayInputStream(bytes(HEADER)) {
            @Override public void close() throws IOException { throw new IOException("CLOSE_FAILED"); }
        };
        try { BoundedManifestReader.readOwned(closeBroken); throw new AssertionError("close error swallowed"); }
        catch (IOException e) { check("CLOSE_FAILED".equals(e.getMessage()), "close failure propagated"); }
        AtomicBoolean closed = new AtomicBoolean();
        InputStream broken = new InputStream() {
            public int read() throws IOException { throw new IOException("READ_FAILED"); }
            public void close() { closed.set(true); }
        };
        try { BoundedManifestReader.readOwned(broken); throw new AssertionError("read error swallowed"); }
        catch (IOException e) { check("READ_FAILED".equals(e.getMessage()) && closed.get(), "read failure propagated and closed"); }
    }

    private static void put(Path path, String... rows) throws IOException {
        Files.writeString(path, HEADER + String.join("\n", rows), StandardCharsets.UTF_8);
    }
    private static void waitFor(CountDownLatch latch) {
        try {
            if (!latch.await(5, TimeUnit.SECONDS)) throw new AssertionError("latch timeout");
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new AssertionError("unexpected interruption", e);
        }
    }
    private static boolean terminated(Set<Thread> threads) throws InterruptedException {
        for (Thread thread : threads) thread.join(5_000);
        return threads.stream().noneMatch(Thread::isAlive);
    }
    private static void parallelChecks(Path path, Recorder recorder) throws Exception {
        CountDownLatch entered = new CountDownLatch(2), secondParsed = new CountDownLatch(1);
        Set<Thread> threads = ConcurrentHashMap.newKeySet();
        List<String> completed = Collections.synchronizedList(new ArrayList<>());
        ParallelManifestIntake.Parser ordered = line -> {
            threads.add(Thread.currentThread());
            entered.countDown(); waitFor(entered);
            if (line.startsWith("SUR-A")) waitFor(secondParsed);
            AcceptedSurvey accepted = ManifestRowParser.parse(line);
            completed.add(accepted.getId());
            if (line.startsWith("SUR-B")) secondParsed.countDown();
            return accepted;
        };
        put(path, row("SUR-A", 1), row("SUR-B", 2));
        check(new ParallelManifestIntake(recorder, 2, ordered).importFile(path)
                .equals(new Submitted(new Applied(2, 0, 2))), "accepted batch");
        check(threads.size() == 2 && terminated(threads), "two concurrent workers terminated");
        check(completed.equals(List.of("SUR-B", "SUR-A")), "forced reverse completion");
        check(recorder.commands.stream().map(c -> c.survey().getId()).toList().equals(List.of("SUR-A", "SUR-B")), "encounter order retained");
        check(recorder.calls == 1 && recorder.caller == Thread.currentThread(), "one caller-thread write");
        try { recorder.commands.clear(); throw new AssertionError("mutable commands"); }
        catch (UnsupportedOperationException e) { check(true, "commands immutable"); }

        CountDownLatch laterRejected = new CountDownLatch(1);
        put(path, row("SUR-C", 0), "bad-columns");
        var invalid = new ParallelManifestIntake(recorder, 2, line -> {
            if (line.startsWith("SUR-C")) waitFor(laterRejected);
            try { return ManifestRowParser.parse(line); }
            finally { if (line.equals("bad-columns")) laterRejected.countDown(); }
        });
        check(invalid.importFile(path).equals(new InvalidRow(2, "INVALID_COUNT")), "earliest file line wins");
        check(recorder.calls == 1, "no write for invalid rows");

        Set<Thread> failedThreads = ConcurrentHashMap.newKeySet();
        RuntimeException bug = new IllegalStateException("WORKER_BROKEN");
        put(path, row("SUR-D", 1));
        try {
            new ParallelManifestIntake(recorder, 2, line -> { failedThreads.add(Thread.currentThread()); throw bug; }).importFile(path);
            throw new AssertionError("worker failure swallowed");
        } catch (ExecutionException e) { check(e.getCause() == bug, "unexpected worker cause retained"); }
        check(recorder.calls == 1 && terminated(failedThreads), "failed worker pool terminated without write");
    }

    private static void interruptionChecks(Path path, Recorder recorder) throws Exception {
        CountDownLatch started = new CountDownLatch(1), stopped = new CountDownLatch(1);
        AtomicReference<Throwable> outcome = new AtomicReference<>();
        put(path, row("SUR-I", 1));
        ParallelManifestIntake intake = new ParallelManifestIntake(recorder, 1, line -> {
            started.countDown();
            try { new CountDownLatch(1).await(); throw new AssertionError("not cancelled"); }
            catch (InterruptedException e) { throw new AssertionError("worker cancelled", e); }
            finally { stopped.countDown(); }
        });
        Thread caller = new Thread(() -> {
            try { intake.importFile(path); outcome.set(new AssertionError("interruption lost")); }
            catch (Throwable e) { outcome.set(e); }
        });
        caller.start();
        try { waitFor(started); }
        finally { caller.interrupt(); caller.join(5_000); }
        check(!caller.isAlive(), "interrupted caller terminated");
        check(stopped.getCount() == 0, "pending worker cancelled and awaited");
        check(outcome.get() instanceof InterruptedException, "caller interruption propagated");
        check(recorder.calls == 1, "interruption does not publish");
    }

    public static void main(String[] args) throws Exception {
        readerChecks();
        Path path = Files.createTempFile("atsj-bounded-", ".tsv");
        try {
            Recorder recorder = new Recorder();
            var intake = new ParallelManifestIntake(recorder, 2);
            put(path);
            check(intake.importFile(path).equals(new NoChanges()) && recorder.calls == 0, "header-only no write");
            try { new ParallelManifestIntake(recorder, 5); throw new AssertionError("worker cap"); }
            catch (IllegalArgumentException e) { check("INVALID_WORKER_COUNT".equals(e.getMessage()), "worker cap"); }
            Files.write(path, new byte[65_537]);
            try { intake.importFile(path); throw new AssertionError("oversized intake"); }
            catch (SurveyInputException e) {
                check("MANIFEST_BYTE_LIMIT".equals(e.getCode()) && recorder.calls == 0, "file rejection never writes");
            }
            parallelChecks(path, recorder);
            interruptionChecks(path, recorder);
            put(path, row("SUR-A", 1));
            recorder.failure = new WriteFailure("WRITE_UNCERTAIN", new IOException("unavailable"));
            try { intake.importFile(path); throw new AssertionError("port error"); }
            catch (WriteFailure e) { check(e == recorder.failure && recorder.calls == 2, "no retry of checked write failure"); }

            BatchSurveyStore store = new BatchSurveyStore();
            var real = new ParallelManifestIntake(new LocalSurveyBatchAdapter(store), 4);
            put(path, row("SUR-A", 2), row("SUR-B", 3));
            check(real.importFile(path).equals(new Submitted(new Applied(2, 0, 2))), "actual local store published");
            put(path, row("SUR-C", 7), row("SUR-A", 9));
            check(real.importFile(path).equals(new Submitted(new Rejected(1, "SUR-A", Reason.ALREADY_REGISTERED))), "duplicate typed rejection");
            check(store.snapshot().stream().map(AcceptedSurvey::getId).toList().equals(List.of("SUR-A", "SUR-B")), "no duplicate prefix");
            put(path, row("SUR-C", 7), row("SUR-D", 0));
            check(real.importFile(path).equals(new InvalidRow(3, "INVALID_COUNT")), "late row rejection");
            check(store.find("SUR-C") == null, "no invalid prefix");
        } finally { Files.delete(path); }
        check(!Files.exists(path), "test file removed");
        System.out.println(passed + " checks passed");
    }
}
