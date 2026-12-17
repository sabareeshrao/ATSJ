package com.atsj.survey.service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;
import java.util.Objects;
import java.util.regex.Pattern;

public final class ArtifactSha256 {
    private static final int BUFFER_SIZE = 8192;
    private static final Pattern CANONICAL_HEX = Pattern.compile("[0-9a-f]{64}");

    private ArtifactSha256() {}

    private static MessageDigest newDigest() {
        try {
            return MessageDigest.getInstance("SHA-256");
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA_256_UNAVAILABLE", ex);
        }
    }

    public record Measurement(long bytes, String sha256) {
        public Measurement {
            if (bytes < 0) throw new IllegalArgumentException("NEGATIVE_ARTIFACT_SIZE");
            requireCanonical(sha256);
        }
    }

    public static String digest(Path artifact) throws IOException {
        return measure(artifact).sha256();
    }

    public static Measurement measure(Path artifact) throws IOException {
        Objects.requireNonNull(artifact, "artifact");
        MessageDigest sha256 = newDigest();
        byte[] buffer = new byte[BUFFER_SIZE];
        long count = 0;
        try (InputStream input = Files.newInputStream(artifact)) {
            int read;
            while ((read = input.read(buffer)) != -1) {
                sha256.update(buffer, 0, read);
                count = Math.addExact(count, read);
            }
        }
        return new Measurement(count, HexFormat.of().formatHex(sha256.digest()));
    }

    private static String requireCanonical(String value) {
        if (value == null || !CANONICAL_HEX.matcher(value).matches()) {
            throw new IllegalArgumentException("EXPECTED_SHA256_LOWERCASE_HEX");
        }
        return value;
    }

    public record Verification(String expected, String actual) {
        public Verification {
            requireCanonical(expected);
            requireCanonical(actual);
        }

        public boolean matches() {
            return expected.equals(actual);
        }
    }

    public static Verification verify(Path artifact, String expected) throws IOException {
        String canonical = requireCanonical(expected);
        return new Verification(canonical, digest(artifact));
    }
}
