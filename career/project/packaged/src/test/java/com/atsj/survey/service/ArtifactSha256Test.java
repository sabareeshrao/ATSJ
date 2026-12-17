package com.atsj.survey.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HexFormat;

public final class ArtifactSha256Test {
    private static int checks;
    private static final String EMPTY = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    private static final String ABC = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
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
    private static String reference(byte[] contents) throws Exception {
        return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(contents));
    }
    private static byte[] fixture(int length) {
        byte[] bytes = new byte[length];
        for (int i = 0; i < length; i++) bytes[i] = (byte) (i * 31 + 7);
        return bytes;
    }
    private static void vectorsAndChunks(Path dir) throws Exception {
        Path path = dir.resolve("vector.bin");
        Files.write(path, new byte[0]);
        check(ArtifactSha256.digest(path).equals(EMPTY), "Known empty SHA-256 vector");
        Files.writeString(path, "abc", StandardCharsets.US_ASCII);
        check(ArtifactSha256.digest(path).equals(ABC), "Known abc SHA-256 vector");
        check(ArtifactSha256.digest(path).matches("[0-9a-f]{64}"), "Canonical 64-character lowercase hex");
        check(ArtifactSha256.verify(path, ABC).matches(), "Known digest verifies");
        for (int length : new int[] {1, 8191, 8192, 8193, 16425, 1_048_589}) {
            byte[] bytes = fixture(length);
            Files.write(path, bytes);
            check(ArtifactSha256.digest(path).equals(reference(bytes)), "Exact buffer-boundary parity: " + length);
            check(Arrays.equals(Files.readAllBytes(path), bytes), "Read-only digest: " + length);
        }
    }

    private static void changedContent(Path dir) throws Exception {
        Path original = dir.resolve("original.bin");
        Path altered = dir.resolve("altered.bin");
        byte[] bytes = fixture(9000);
        Files.write(original, bytes);
        String expected = ArtifactSha256.digest(original);
        bytes[8192] ^= 1;
        Files.write(altered, bytes);
        check(Files.size(original) == Files.size(altered), "Same-length changed fixture");
        var mismatch = ArtifactSha256.verify(altered, expected);
        check(!mismatch.matches(), "Same-length mutation detected by digest");
        check(mismatch.expected().equals(expected), "Expected digest retained");
        check(mismatch.actual().equals(reference(bytes)), "Actual changed digest retained");
        check(!mismatch.expected().equals(mismatch.actual()), "Changed digest differs");
        check(ArtifactSha256.verify(original, expected).matches(), "Original artifact remains valid");
        check(Arrays.equals(Files.readAllBytes(altered), bytes), "Verification does not repair or mutate artifact");
    }

    private static void rejectedInputs(Path dir) throws Exception {
        Path absent = dir.resolve("missing.bin");
        rejects(IllegalArgumentException.class, () -> ArtifactSha256.verify(absent, "bad"), "Bad expected digest rejected before file open");
        rejects(IllegalArgumentException.class, () -> ArtifactSha256.verify(absent, ABC.toUpperCase(java.util.Locale.ROOT)), "Uppercase digest rejected");
        rejects(IllegalArgumentException.class, () -> ArtifactSha256.verify(absent, ABC + "\n"), "Trailing whitespace rejected");
        rejects(IllegalArgumentException.class, () -> ArtifactSha256.verify(absent, "g".repeat(64)), "Non-hex digest rejected");
        rejects(IllegalArgumentException.class, () -> ArtifactSha256.verify(absent, null), "Null expected digest rejected");
        rejects(IllegalArgumentException.class, () -> new ArtifactSha256.Verification(ABC, "invalid"), "Invalid result digest rejected");
        rejects(NoSuchFileException.class, () -> ArtifactSha256.verify(absent, ABC), "Missing artifact I/O error propagated");
        rejects(NullPointerException.class, () -> ArtifactSha256.digest(null), "Null path rejected");
        check(!Files.exists(absent), "Verification did not create missing artifact");
    }

    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("atsj-digest-test-");
        try { vectorsAndChunks(dir); changedContent(dir); rejectedInputs(dir); }
        finally {
            try (var paths = Files.walk(dir)) {
                for (Path path : paths.sorted(Comparator.reverseOrder()).toList()) Files.delete(path);
            }
        }
        check(!Files.exists(dir), "Isolated test directory removed");
        System.out.println(checks + " checks passed");
    }
}
