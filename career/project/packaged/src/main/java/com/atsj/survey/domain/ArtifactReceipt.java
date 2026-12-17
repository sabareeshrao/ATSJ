package com.atsj.survey.domain;

import java.time.Instant;
import java.util.Objects;
import java.util.regex.Pattern;

public record ArtifactReceipt(String filename, long bytes, String sha256,
                              Instant observedAt, Provenance provenance) {
    public enum Provenance { LOCAL_READ_SHA256 }

    private static final Pattern DIGEST = Pattern.compile("[0-9a-f]{64}");

    public ArtifactReceipt {
        validateFilename(filename);
        if (bytes < 0) throw new IllegalArgumentException("NEGATIVE_ARTIFACT_SIZE");
        if (sha256 == null || !DIGEST.matcher(sha256).matches()) {
            throw new IllegalArgumentException("INVALID_RECEIPT_SHA256");
        }
        Objects.requireNonNull(observedAt, "observedAt");
        Objects.requireNonNull(provenance, "provenance");
    }

    public static String validateFilename(String value) {
        if (value == null || value.isBlank() || value.equals(".") || value.equals("..")
                || value.indexOf('/') >= 0 || value.indexOf('\\') >= 0
                || value.codePoints().anyMatch(cp -> Character.isISOControl(cp)
                        || Character.getType(cp) == Character.SURROGATE
                        || cp == 0x2028 || cp == 0x2029)) {
            throw new IllegalArgumentException("INVALID_RECEIPT_FILENAME");
        }
        return value;
    }
}
