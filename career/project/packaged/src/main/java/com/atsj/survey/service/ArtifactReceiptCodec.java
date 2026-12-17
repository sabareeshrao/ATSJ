package com.atsj.survey.service;

import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.time.DateTimeException;
import java.time.Instant;
import java.util.Objects;
import com.atsj.survey.domain.ArtifactReceipt;

public final class ArtifactReceiptCodec {
    public static final int MAX_BYTES = 4096;
    public static final String VERSION = "ATSJ-RECEIPT/1";

    private ArtifactReceiptCodec() {}

    public static byte[] encode(ArtifactReceipt receipt) {
        Objects.requireNonNull(receipt, "receipt");
        String text = VERSION + "\n"
                + "filename=" + receipt.filename() + "\n"
                + "bytes=" + receipt.bytes() + "\n"
                + "sha256=" + receipt.sha256() + "\n"
                + "observedAt=" + receipt.observedAt() + "\n"
                + "provenance=" + receipt.provenance() + "\n";
        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
        requireBound(bytes.length);
        return bytes;
    }

    private static void requireBound(int size) {
        if (size > MAX_BYTES) throw new IllegalArgumentException("RECEIPT_TOO_LARGE");
    }

    private static String field(String line, String prefix) {
        if (!line.startsWith(prefix)) throw new IllegalArgumentException("RECEIPT_STRUCTURE");
        return line.substring(prefix.length());
    }

    public static ArtifactReceipt decode(byte[] bytes) {
        Objects.requireNonNull(bytes, "bytes");
        requireBound(bytes.length);
        final String text;
        try {
            text = StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(bytes)).toString();
        } catch (CharacterCodingException ex) {
            throw new IllegalArgumentException("RECEIPT_INVALID_UTF8", ex);
        }
        String[] lines = text.split("\n", -1);
        if (lines.length == 0 || !VERSION.equals(lines[0])) {
            throw new IllegalArgumentException("RECEIPT_UNSUPPORTED_VERSION");
        }
        if (lines.length != 7 || !lines[6].isEmpty()) {
            throw new IllegalArgumentException("RECEIPT_STRUCTURE");
        }
        String filename = field(lines[1], "filename=");
        String amount = field(lines[2], "bytes=");
        String digest = field(lines[3], "sha256=");
        String time = field(lines[4], "observedAt=");
        String origin = field(lines[5], "provenance=");
        final long count;
        try { count = Long.parseLong(amount); }
        catch (NumberFormatException ex) { throw new IllegalArgumentException("RECEIPT_INVALID_BYTES", ex); }
        if (count < 0 || !Long.toString(count).equals(amount)) {
            throw new IllegalArgumentException("RECEIPT_INVALID_BYTES");
        }
        final Instant observedAt;
        try { observedAt = Instant.parse(time); }
        catch (DateTimeException ex) { throw new IllegalArgumentException("RECEIPT_INVALID_TIME", ex); }
        if (!observedAt.toString().equals(time)) throw new IllegalArgumentException("RECEIPT_INVALID_TIME");
        return new ArtifactReceipt(filename, count, digest, observedAt,
                ArtifactReceipt.Provenance.valueOf(origin));
    }

    public static ArtifactReceipt read(Path path) throws IOException {
        try (var input = Files.newInputStream(path)) {
            return decode(input.readNBytes(MAX_BYTES + 1));
        }
    }

    public static Path publish(Path path, ArtifactReceipt receipt, CsvFilePublisher.Mode mode) throws IOException {
        byte[] bytes = encode(receipt);
        return CsvFilePublisher.publishStaged(path, mode, staged -> Files.write(staged, bytes,
                StandardOpenOption.WRITE, StandardOpenOption.TRUNCATE_EXISTING));
    }
}
