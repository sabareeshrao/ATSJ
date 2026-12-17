package com.atsj.survey.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.Arrays;
import java.util.Comparator;
import com.atsj.survey.domain.ArtifactReceipt;

public final class ArtifactReceiptTest {
    private static int checks;
    private static final Instant TIME = Instant.parse("2026-12-17T00:00:00Z");
    private static final Clock CLOCK = Clock.fixed(TIME, ZoneOffset.UTC);
    private static final String ABC = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
    private static final ArtifactReceipt.Provenance LOCAL = ArtifactReceipt.Provenance.LOCAL_READ_SHA256;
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
    private static void singlePassAndValue(Path dir) throws Exception {
        Path path = dir.resolve("survey తెలుగు.csv");
        Files.writeString(path, "abc");
        var observed = ArtifactReceiptService.observe(path, CLOCK);
        check(observed.filename().equals("survey తెలుగు.csv"), "Exact Unicode basename");
        check(observed.bytes() == 3, "Read byte count");
        check(observed.sha256().equals(ABC), "Known digest from same read");
        check(observed.observedAt().equals(TIME), "Injected clock observation Instant");
        check(observed.provenance() == LOCAL, "Explicit local observation provenance");
        var equal = new ArtifactReceipt(observed.filename(), 3, ABC, TIME, LOCAL);
        check(observed.equals(equal) && observed.hashCode() == equal.hashCode(), "Receipt value equality and consistent hashCode");
        check(ArtifactReceiptService.verify(path, observed).matches(), "Exact receipt verifies");
        Files.writeString(path, "abcd");
        var next = ArtifactReceiptService.observe(path, CLOCK);
        check(next.bytes() == 4 && next.sha256().equals(ArtifactSha256.digest(path)), "Later observation captures coherent count and digest");
        check(observed.bytes() == 3 && observed.sha256().equals(ABC), "Earlier immutable receipt unchanged");
        var measurement = ArtifactSha256.measure(path);
        check(measurement.bytes() == 4 && measurement.sha256().equals(next.sha256()), "Single-pass measurement parity");
        Files.write(path, new byte[8193]);
        check(ArtifactSha256.measure(path).bytes() == 8193, "Count includes partial final buffer");
        Files.write(path, new byte[0]);
        check(ArtifactSha256.measure(path).bytes() == 0, "Empty artifact has zero measured bytes");
    }

    private static void mismatchDetails(Path dir) throws Exception {
        Path path = dir.resolve("inventory.zip");
        Files.writeString(path, "abc");
        var expected = ArtifactReceiptService.observe(path, CLOCK);
        Path renamed = dir.resolve("renamed.zip");
        Files.copy(path, renamed);
        var rename = ArtifactReceiptService.verify(renamed, expected);
        check(!rename.filenameMatches() && rename.sizeMatches() && rename.digestMatches(), "Identical bytes under different name rejected by policy");
        check(!rename.matches(), "Rename mismatch false");
        Files.writeString(path, "abd");
        byte[] changed = Files.readAllBytes(path);
        var mutation = ArtifactReceiptService.verify(path, expected);
        check(mutation.filenameMatches() && mutation.sizeMatches() && !mutation.digestMatches(), "Same-size mutation isolated to digest mismatch");
        check(!mutation.matches(), "Changed bytes rejected");
        check(Arrays.equals(changed, Files.readAllBytes(path)), "Verification does not modify file");
        Files.writeString(path, "abcdef");
        var grown = ArtifactReceiptService.verify(path, expected);
        check(grown.filenameMatches() && !grown.sizeMatches() && !grown.digestMatches(), "Different length exposes size and digest mismatches");
        check(!grown.matches(), "Different length rejected");
        check(grown.expected().equals(expected), "Expected value retained");
    }

    private static void validation(Path dir) throws Exception {
        rejects(IllegalArgumentException.class, () -> new ArtifactReceipt("../bad", 3, ABC, TIME, LOCAL), "Reject path traversal-like filename");
        rejects(IllegalArgumentException.class, () -> new ArtifactReceipt("a\\b", 3, ABC, TIME, LOCAL), "Reject backslash separator");
        rejects(IllegalArgumentException.class, () -> new ArtifactReceipt("a\nb", 3, ABC, TIME, LOCAL), "Reject control characters");
        rejects(IllegalArgumentException.class, () -> new ArtifactReceipt(" ", 3, ABC, TIME, LOCAL), "Reject blank filename");
        rejects(IllegalArgumentException.class, () -> new ArtifactReceipt("x", -1, ABC, TIME, LOCAL), "Reject negative bytes");
        rejects(IllegalArgumentException.class, () -> new ArtifactReceipt("x", 3, "bad", TIME, LOCAL), "Reject malformed digest");
        rejects(NullPointerException.class, () -> new ArtifactReceipt("x", 3, ABC, null, LOCAL), "Reject null observation time");
        rejects(NullPointerException.class, () -> new ArtifactReceipt("x", 3, ABC, TIME, null), "Reject null provenance");
        rejects(IllegalArgumentException.class, () -> new ArtifactSha256.Measurement(-1, ABC), "Invalid measurement rejected");
        rejects(IllegalArgumentException.class, () -> new ArtifactSha256.Measurement(1, "bad"), "Invalid measurement digest rejected");
        Path missing = dir.resolve("absent.csv");
        rejects(NoSuchFileException.class, () -> ArtifactReceiptService.observe(missing, CLOCK), "Missing artifact fails");
        rejects(NullPointerException.class, () -> ArtifactReceiptService.observe(missing, null), "Reject null clock before opening file");
        check(!Files.exists(missing), "Observation never creates artifact");
    }

    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("atsj-receipt-test-");
        try { singlePassAndValue(dir); mismatchDetails(dir); validation(dir); }
        finally {
            try (var files = Files.walk(dir)) {
                for (Path path : files.sorted(Comparator.reverseOrder()).toList()) Files.delete(path);
            }
        }
        check(!Files.exists(dir), "Isolated test directory removed");
        System.out.println(checks + " checks passed");
    }
}
