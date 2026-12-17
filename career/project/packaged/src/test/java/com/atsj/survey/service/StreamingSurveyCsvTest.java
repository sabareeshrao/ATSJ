package com.atsj.survey.service;

import java.io.BufferedWriter;
import java.io.IOException;
import java.io.StringWriter;
import java.io.Writer;
import java.nio.charset.StandardCharsets;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class StreamingSurveyCsvTest {
    private static int checks;
    private static final String HEADER = "id,images,bytes\r\n";
    @FunctionalInterface private interface Attempt { void run() throws Exception; }
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        checks++;
        System.out.println("PASS " + label);
    }
    private static void rejects(Class<? extends Exception> type, Attempt action, String label) throws Exception {
        try { action.run(); }
        catch (Exception ex) { check(type.isInstance(ex), label + " (" + ex.getClass().getSimpleName() + ")"); return; }
        throw new AssertionError("Expected rejection: " + label);
    }
    private static AcceptedSurvey row(String id, int images, long bytes) {
        return AcceptedSurvey.from(new SurveyRecord(id, images, bytes, 0, 0));
    }
    private static final class SpyWriter extends Writer {
        final StringBuilder text = new StringBuilder();
        int writes, flushes, closes;
        int rejectAt = Integer.MAX_VALUE;
        @Override public void write(char[] chars, int offset, int length) throws IOException {
            if (++writes == rejectAt) throw new IOException("WRITE_FAILED");
            text.append(chars, offset, length);
        }
        @Override public void flush() { flushes++; }
        @Override public void close() { closes++; }
    }
    private static void incrementalAndOwnership() throws Exception {
        var a = row("SUR-A,B", 1, 10);
        var b = row("SUR-\"quote\"\r\nతెలుగు-😀", Integer.MAX_VALUE, Long.MAX_VALUE);
        var input = new ArrayList<>(List.of(a, b, b));
        var spy = new SpyWriter();
        AtomicInteger calls = new AtomicInteger();
        String expected = SurveyCsvExport.render(input, s -> true);
        StreamingSurveyCsv.write(input, s -> { if (calls.incrementAndGet() == 1) input.clear(); return true; }, spy);
        check(spy.text.toString().equals(expected), "Exact legacy parity with multiline Unicode and duplicate");
        check(calls.get() == 3, "Predicate once per snapshot occurrence");
        check(spy.writes > 3, "Incremental writes not one export-sized write");
        check(spy.flushes == 0 && spy.closes == 0, "Caller owns flush and close");
        var empty = new StringWriter();
        StreamingSurveyCsv.write(List.of(a), s -> false, empty);
        check(empty.toString().equals(HEADER), "Filtered header-only output");
        var untouched = new SpyWriter();
        rejects(IllegalArgumentException.class, () -> StreamingSurveyCsv.write(null, s -> true, untouched), "Null source rejected");
        rejects(IllegalArgumentException.class, () -> StreamingSurveyCsv.write(List.of(a), null, untouched), "Null predicate rejected");
        rejects(NullPointerException.class, () -> StreamingSurveyCsv.write(List.of(a), s -> true, null), "Null writer rejected");
        rejects(NullPointerException.class, () -> StreamingSurveyCsv.write(Arrays.asList(a, null), s -> true, untouched), "Null entry rejected before write");
        check(untouched.writes == 0, "Invalid input produces no writes");
    }

    private static void failuresAndSuppression() throws Exception {
        var spy = new SpyWriter();
        spy.rejectAt = 3;
        rejects(IOException.class, () -> StreamingSurveyCsv.write(List.of(row("A", 1, 10)), s -> true, spy), "Mid-record I/O failure propagates");
        check(spy.text.toString().startsWith(HEADER), "Direct writer may contain partial output");
        check(spy.flushes == 0 && spy.closes == 0, "Direct writer remains caller-owned on failure");
        var failing = new Writer() {
            @Override public void write(char[] c, int o, int n) throws IOException { throw new IOException("FLUSH_WRITE"); }
            @Override public void flush() {}
            @Override public void close() throws IOException { throw new IOException("CLOSE_FAILED"); }
        };
        try (BufferedWriter buffered = new BufferedWriter(failing)) {
            buffered.write("buffered data");
            throw new IOException("BODY_FAILED");
        } catch (IOException ex) {
            check(ex.getMessage().equals("BODY_FAILED"), "Try-with-resources retains primary body failure");
            check(ex.getSuppressed().length == 1, "Close failure becomes suppressed");
            check(ex.getSuppressed()[0].getMessage().equals("FLUSH_WRITE"), "Flush failure preserved during close");
            check(ex.getSuppressed()[0].getSuppressed()[0].getMessage().equals("CLOSE_FAILED"), "Nested close failure preserved");
        }
    }

    private static void filePublication(Path dir) throws Exception {
        Path target = dir.resolve("survey.csv");
        var data = List.of(row("SUR-తెలుగు-😀", 1, 10));
        var expected = SurveyCsvExport.render(data, s -> true);
        StreamingCsvFilePublisher.publish(target, data, s -> true, CsvFilePublisher.Mode.CREATE);
        check(Arrays.equals(Files.readAllBytes(target), expected.getBytes(StandardCharsets.UTF_8)), "Closed staging file exact UTF-8 bytes");
        rejects(FileAlreadyExistsException.class, () -> StreamingCsvFilePublisher.publish(target, data, s -> false, CsvFilePublisher.Mode.CREATE), "CREATE collision rejected");
        check(Files.readString(target).equals(expected), "Collision preserves complete prior export");
        rejects(IOException.class, () -> StreamingCsvFilePublisher.publishContent(target, CsvFilePublisher.Mode.REPLACE, writer -> {
            writer.write("partial replacement"); throw new IOException("BODY_FAILED");
        }), "Partial staged write failure propagated");
        check(Files.readString(target).equals(expected), "Failed staged write preserves previous export");
        rejects(IOException.class, () -> StreamingCsvFilePublisher.publishContent(target, CsvFilePublisher.Mode.REPLACE,
                writer -> writer.write("bad" + (char) 0xD800)), "Malformed UTF-16 fails when owned writer closes");
        check(Files.readString(target).equals(expected), "Close failure prevents replacement");
        Path absent = dir.resolve("absent.csv");
        rejects(IllegalStateException.class, () -> StreamingCsvFilePublisher.publish(absent, data,
                s -> { throw new IllegalStateException("RULE_FAILED"); }, CsvFilePublisher.Mode.CREATE), "Predicate failure prevents new output");
        check(!Files.exists(absent), "No partial file after rejected predicate");
        StreamingCsvFilePublisher.publish(target, data, s -> false, CsvFilePublisher.Mode.REPLACE);
        check(Files.readString(target).equals(HEADER), "Explicit replacement writes header-only file");
        try (var paths = Files.list(dir)) {
            check(paths.noneMatch(p -> p.getFileName().toString().startsWith(".atsj-export-")), "No staging leak after success or failure");
        }
    }

    public static void main(String[] args) throws Exception {
        incrementalAndOwnership();
        failuresAndSuppression();
        Path dir = Files.createTempDirectory("atsj-stream-test-");
        try { filePublication(dir); }
        finally {
            try (var paths = Files.walk(dir)) {
                for (Path path : paths.sorted(Comparator.reverseOrder()).toList()) Files.delete(path);
            }
        }
        check(!Files.exists(dir), "Isolated test directory cleaned");
        System.out.println(checks + " checks passed");
    }
}
