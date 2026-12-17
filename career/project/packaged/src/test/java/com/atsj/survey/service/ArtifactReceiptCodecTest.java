package com.atsj.survey.service;

import java.nio.charset.StandardCharsets;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.util.Arrays;
import java.util.Comparator;
import com.atsj.survey.domain.ArtifactReceipt;

public final class ArtifactReceiptCodecTest {
    private static int checks;
    private static final String ABC = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
    private static final Instant TIME = Instant.parse("2026-12-17T00:00:00Z");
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
    private static ArtifactReceipt receipt(String filename, long count) {
        return new ArtifactReceipt(filename, count, ABC, TIME, LOCAL);
    }
    private static byte[] utf8(String text) { return text.getBytes(StandardCharsets.UTF_8); }
    private static String text(ArtifactReceipt value) {
        return new String(ArtifactReceiptCodec.encode(value), StandardCharsets.UTF_8);
    }
    private static void canonicalRoundTrip() throws Exception {
        var value = receipt("survey=తెలుగు-😀.zip", 3);
        byte[] encoded = ArtifactReceiptCodec.encode(value);
        String canonical = "ATSJ-RECEIPT/1\nfilename=survey=తెలుగు-😀.zip\nbytes=3\nsha256="
                + ABC + "\nobservedAt=" + TIME + "\nprovenance=LOCAL_READ_SHA256\n";
        check(Arrays.equals(encoded, utf8(canonical)), "Exact UTF-8 canonical bytes, LF and equals preservation");
        check(ArtifactReceiptCodec.decode(encoded).equals(value), "Unicode receipt round trip");
        check(Arrays.equals(ArtifactReceiptCodec.encode(ArtifactReceiptCodec.decode(encoded)), encoded), "Canonical re-encoding identical");
        check(ArtifactReceiptCodec.decode(ArtifactReceiptCodec.encode(receipt("max.zip", Long.MAX_VALUE))).bytes() == Long.MAX_VALUE, "Long maximum round trip");
        check(ArtifactReceiptCodec.decode(ArtifactReceiptCodec.encode(receipt("empty.zip", 0))).bytes() == 0, "Zero count round trip");
        encoded[0] = 0;
        check(ArtifactReceiptCodec.encode(value)[0] == 'A', "Returned byte array does not mutate receipt");
    }

    private static void structuralRejections() throws Exception {
        String canonical = text(receipt("inventory.zip", 3));
        for (String invalid : new String[] {
                canonical.replace("RECEIPT/1", "RECEIPT/2"),
                "\uFEFF" + canonical,
                canonical.replace("\n", "\r\n"),
                canonical.replace("bytes=3\n", "bytes=3\nbytes=9\n"),
                canonical.replace("bytes=3\n", "unknown=3\n"),
                canonical.replace("bytes=3\n", ""),
                canonical.replace("filename=inventory.zip\nbytes=3", "bytes=3\nfilename=inventory.zip"),
                canonical.substring(0, canonical.length()-1),
                canonical + "\n" }) {
            rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.decode(utf8(invalid)), "Reject noncanonical structure");
        }
        byte[] invalidUtf8 = utf8(canonical);
        invalidUtf8[invalidUtf8.length - 2] = (byte) 0xFF;
        rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.decode(invalidUtf8), "Reject malformed UTF-8");
        for (String bad : new String[] {"03", "+3", "-3", "3 ", "9223372036854775808"}) {
            rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.decode(utf8(canonical.replace("bytes=3", "bytes=" + bad))), "Reject noncanonical or out-of-range byte count: " + bad);
        }
        rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.decode(utf8(canonical.replace(ABC, ABC.toUpperCase(java.util.Locale.ROOT)))), "Reject uppercase digest");
        rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.decode(utf8(canonical.replace(TIME.toString(), "2026-12-17T00:00:00.000Z"))), "Reject noncanonical timestamp");
        rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.decode(utf8(canonical.replace("LOCAL_READ_SHA256", "SIGNED"))), "Reject unknown provenance");
        rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.decode(utf8(canonical.replace("inventory.zip", "../x"))), "Reject illegal filename");
    }

    private static void boundsAndPublication(Path dir) throws Exception {
        int overhead = ArtifactReceiptCodec.encode(receipt("x", 3)).length - 1;
        var exact = receipt("x".repeat(ArtifactReceiptCodec.MAX_BYTES - overhead), 3);
        var oversized = receipt(exact.filename() + "x", 3);
        byte[] boundary = ArtifactReceiptCodec.encode(exact);
        check(boundary.length == ArtifactReceiptCodec.MAX_BYTES, "Exactly maximum receipt bytes accepted");
        check(ArtifactReceiptCodec.decode(boundary).equals(exact), "Maximum-sized document round trip");
        rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.encode(oversized), "Encoder rejects oversized receipt");
        rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.decode(new byte[ArtifactReceiptCodec.MAX_BYTES + 1]), "Decoder rejects oversized input");
        Path huge = dir.resolve("huge.receipt");
        Files.write(huge, new byte[ArtifactReceiptCodec.MAX_BYTES + 100]);
        rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.read(huge), "Bounded file reader rejects oversized document");
        Path target = dir.resolve("inventory.receipt");
        var first = receipt("inventory.zip", 3);
        ArtifactReceiptCodec.publish(target, first, CsvFilePublisher.Mode.CREATE);
        check(ArtifactReceiptCodec.read(target).equals(first), "Published v1 receipt decoded");
        byte[] before = Files.readAllBytes(target);
        rejects(FileAlreadyExistsException.class, () -> ArtifactReceiptCodec.publish(target, receipt("new.zip", 5), CsvFilePublisher.Mode.CREATE), "CREATE collision fails");
        check(Arrays.equals(before, Files.readAllBytes(target)), "Existing receipt survives collision");
        rejects(IllegalArgumentException.class, () -> ArtifactReceiptCodec.publish(target, oversized, CsvFilePublisher.Mode.REPLACE), "Oversized replacement fails before staging");
        check(Arrays.equals(before, Files.readAllBytes(target)), "Encoding failure preserves prior file");
        var second = receipt("new.zip", 5);
        ArtifactReceiptCodec.publish(target, second, CsvFilePublisher.Mode.REPLACE);
        check(ArtifactReceiptCodec.read(target).equals(second), "Explicit REPLACE publishes complete new receipt");
        try (var paths = Files.list(dir)) {
            check(paths.noneMatch(p -> p.getFileName().toString().startsWith(".atsj-export-")), "No staged names remain");
        }
    }

    public static void main(String[] args) throws Exception {
        canonicalRoundTrip();
        structuralRejections();
        Path dir = Files.createTempDirectory("atsj-receipt-codec-");
        try { boundsAndPublication(dir); }
        finally {
            try (var files = Files.walk(dir)) {
                for (Path path : files.sorted(Comparator.reverseOrder()).toList()) Files.delete(path);
            }
        }
        check(!Files.exists(dir), "Isolated test directory removed");
        System.out.println(checks + " checks passed");
    }
}
