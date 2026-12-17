package com.atsj.survey.service;

import java.io.BufferedInputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.zip.CRC32;
import java.util.zip.ZipEntry;
import java.util.zip.ZipFile;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class ZipCsvPublisherTest {
    private static int checks;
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
    private static byte[] inspect(Path path) throws IOException {
        try (ZipFile zip = new ZipFile(path.toFile(), StandardCharsets.UTF_8)) {
            check(zip.size() == 1, "Exactly one archive entry");
            var entry = zip.getEntry("inventory.csv");
            check(entry != null && !entry.isDirectory(), "Fixed entry filename");
            check(entry.getMethod() == ZipEntry.DEFLATED, "DEFLATED compression method");
            byte[] bytes;
            try (var input = new BufferedInputStream(zip.getInputStream(entry))) {
                bytes = input.readAllBytes();
            }
            CRC32 crc = new CRC32();
            crc.update(bytes);
            check(entry.getSize() == bytes.length, "Uncompressed entry size matches data");
            check(entry.getCrc() == crc.getValue(), "CRC matches decompressed bytes");
            return bytes;
        }
    }

    private static void exactAndPolicy(Path dir) throws Exception {
        Path target = dir.resolve("inventory.zip");
        var a = row("SUR-A,B", 1, 10);
        var b = row("SUR-\"quote\"\r\nతెలుగు-😀", Integer.MAX_VALUE, Long.MAX_VALUE);
        var rows = List.of(a, b, b);
        AtomicInteger calls = new AtomicInteger();
        Path published = ZipCsvPublisher.publish(target, rows, s -> { calls.incrementAndGet(); return true; },
                CsvFilePublisher.Mode.CREATE);
        check(published.equals(target.toAbsolutePath().normalize()), "Normalized archive path");
        check(calls.get() == 3, "Predicate once per occurrence");
        byte[] expected = SurveyCsvExport.render(rows, s -> true).getBytes(StandardCharsets.UTF_8);
        check(Arrays.equals(inspect(target), expected), "Exact decompressed CSV parity including duplicates and multiline Unicode");
        byte[] original = Files.readAllBytes(target);
        rejects(FileAlreadyExistsException.class, () -> ZipCsvPublisher.publish(target, rows, s -> false,
                CsvFilePublisher.Mode.CREATE), "CREATE rejects archive collision");
        check(Arrays.equals(original, Files.readAllBytes(target)), "Collision preserves complete archive bytes");
        ZipCsvPublisher.publish(target, rows, s -> false, CsvFilePublisher.Mode.REPLACE);
        check(new String(inspect(target), StandardCharsets.UTF_8).equals("id,images,bytes\r\n"), "REPLACE header-only archive");
    }

    private static void failures(Path dir) throws Exception {
        Path target = dir.resolve("inventory.zip");
        byte[] before = Files.readAllBytes(target);
        rejects(IOException.class, () -> ZipCsvPublisher.publishContent(target, CsvFilePublisher.Mode.REPLACE, writer -> {
            writer.write("partial entry"); throw new IOException("ENTRY_FAILED");
        }), "Failed entry write propagates");
        check(Arrays.equals(before, Files.readAllBytes(target)), "Entry failure preserves previous archive");
        rejects(IOException.class, () -> ZipCsvPublisher.publishContent(target, CsvFilePublisher.Mode.REPLACE,
                writer -> writer.write("bad" + (char) 0xD800)), "UTF-8 encoder reports malformed content");
        check(Arrays.equals(before, Files.readAllBytes(target)), "Encoder close failure preserves archive");
        Path absent = dir.resolve("new.zip");
        rejects(IllegalStateException.class, () -> ZipCsvPublisher.publish(absent, List.of(row("A", 1, 10)),
                s -> { throw new IllegalStateException("RULE_FAILED"); }, CsvFilePublisher.Mode.CREATE), "Predicate failure propagates");
        check(!Files.exists(absent), "Failed predicate leaves no new ZIP");
        rejects(IllegalArgumentException.class, () -> ZipCsvPublisher.publish(absent,
                List.of(row("BAD" + (char) 0, 1, 1)), s -> true, CsvFilePublisher.Mode.CREATE), "Invalid identifier rejects ZIP content");
        check(!Files.exists(absent), "Invalid content leaves no ZIP");
        try (var entries = Files.list(dir)) {
            check(entries.noneMatch(p -> p.getFileName().toString().startsWith(".atsj-export-")), "Temporary staging names cleaned");
        }
    }

    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("atsj-zip-test-");
        try { exactAndPolicy(dir); failures(dir); }
        finally {
            try (var files = Files.walk(dir)) {
                for (Path path : files.sorted(Comparator.reverseOrder()).toList()) Files.delete(path);
            }
        }
        check(!Files.exists(dir), "Isolated test directory removed");
        System.out.println(checks + " checks passed");
    }
}
