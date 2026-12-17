package com.atsj.survey.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.util.Arrays;
import java.util.Comparator;

public final class CsvFilePublisherTest {
    private static int checks;
    private static final String CSV = "id,images,bytes\r\n\"SUR-తెలుగు-😀\",1,10\r\n";
    @FunctionalInterface private interface Attempt { void run() throws Exception; }
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        checks++;
        System.out.println("PASS " + label);
    }
    private static void rejects(Class<? extends Throwable> type, Attempt attempt, String label) throws Exception {
        try {
            attempt.run();
        } catch (Exception ex) {
            check(type.isInstance(ex), label + " (" + ex.getClass().getSimpleName() + ")");
            return;
        }
        throw new AssertionError("Expected rejection: " + label);
    }
    private static long staged(Path dir) throws IOException {
        try (var paths = Files.list(dir)) {
            return paths.filter(p -> p.getFileName().toString().startsWith(".atsj-export-")).count();
        }
    }
    private static void createAndReplace(Path dir) throws Exception {
        Path target = dir.resolve("survey export.csv");
        Path result = CsvFilePublisher.publish(dir.resolve(".").resolve(target.getFileName()), CSV, CsvFilePublisher.Mode.CREATE);
        check(result.equals(target.toAbsolutePath().normalize()), "Absolute normalized result");
        check(Files.isRegularFile(target), "CREATE publishes regular file");
        check(Arrays.equals(Files.readAllBytes(target), CSV.getBytes(StandardCharsets.UTF_8)), "Exact UTF-8 bytes without BOM");
        check(Files.readString(target, StandardCharsets.UTF_8).equals(CSV), "Unicode and CRLF round trip");
        check(staged(dir) == 0, "CREATE clears temporary name");
        rejects(FileAlreadyExistsException.class, () -> CsvFilePublisher.publish(target, "different", CsvFilePublisher.Mode.CREATE), "CREATE rejects existing file");
        check(Files.readString(target).equals(CSV), "CREATE collision preserves prior bytes");
        check(staged(dir) == 0, "CREATE collision clears temporary name");
        CsvFilePublisher.publish(target, "id,images,bytes\r\n", CsvFilePublisher.Mode.REPLACE);
        check(Files.readString(target).equals("id,images,bytes\r\n"), "Explicit REPLACE replaces all bytes");
        check(staged(dir) == 0, "REPLACE clears temporary name");
        Path absent = dir.resolve("absent.csv");
        CsvFilePublisher.publish(absent, CSV, CsvFilePublisher.Mode.REPLACE);
        check(Files.readString(absent).equals(CSV), "REPLACE can publish absent target");
    }

    private static void rejectionAndCleanup(Path dir) throws Exception {
        Path missing = dir.resolve("missing").resolve("x.csv");
        rejects(NoSuchFileException.class, () -> CsvFilePublisher.publish(missing, CSV, CsvFilePublisher.Mode.CREATE), "Missing parent rejected");
        check(!Files.exists(missing.getParent()), "No implicit directory creation");
        Path directory = Files.createDirectory(dir.resolve("directory.csv"));
        rejects(FileAlreadyExistsException.class, () -> CsvFilePublisher.publish(directory, CSV, CsvFilePublisher.Mode.CREATE), "CREATE rejects existing directory");
        check(Files.isDirectory(directory), "Directory retained after rejection");
        rejects(IOException.class, () -> CsvFilePublisher.publish(directory, CSV, CsvFilePublisher.Mode.REPLACE), "REPLACE cannot overwrite directory with staged file");
        check(Files.isDirectory(directory), "Directory retained after failed replacement");
        check(staged(dir) == 0, "Failed publication clears temporary name");
        String invalid = "bad" + (char) 0xD800;
        Path existing = dir.resolve("survey export.csv");
        String previous = Files.readString(existing);
        rejects(IOException.class, () -> CsvFilePublisher.publish(existing, invalid, CsvFilePublisher.Mode.REPLACE), "Malformed UTF-16 fails UTF-8 staging");
        check(Files.readString(existing).equals(previous), "Encoding failure preserves existing destination");
        Path newFile = dir.resolve("bad.csv");
        rejects(IOException.class, () -> CsvFilePublisher.publish(newFile, invalid, CsvFilePublisher.Mode.CREATE), "Encoding failure prevents new publication");
        check(!Files.exists(newFile), "Failed encoding leaves no destination");
        check(staged(dir) == 0, "Encoding failure clears staging names");
        rejects(NullPointerException.class, () -> CsvFilePublisher.publish(null, CSV, CsvFilePublisher.Mode.CREATE), "Null path rejected");
        rejects(NullPointerException.class, () -> CsvFilePublisher.publish(existing, null, CsvFilePublisher.Mode.CREATE), "Null text rejected");
        rejects(NullPointerException.class, () -> CsvFilePublisher.publish(existing, CSV, null), "Null mode rejected");
        rejects(IllegalArgumentException.class, () -> CsvFilePublisher.publish(dir.toAbsolutePath().getRoot(), CSV, CsvFilePublisher.Mode.CREATE), "Root rejected as output filename");
    }

    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("atsj-publication-test-");
        try {
            createAndReplace(dir);
            rejectionAndCleanup(dir);
        } finally {
            try (var paths = Files.walk(dir)) {
                for (Path p : paths.sorted(Comparator.reverseOrder()).toList()) Files.delete(p);
            }
        }
        check(!Files.exists(dir), "Isolated test directory cleaned");
        System.out.println(checks + " checks passed");
    }
}
