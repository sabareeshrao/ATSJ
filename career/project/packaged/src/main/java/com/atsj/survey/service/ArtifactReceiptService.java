package com.atsj.survey.service;

import java.io.IOException;
import java.nio.file.Path;
import java.time.Clock;
import java.util.Objects;
import com.atsj.survey.domain.ArtifactReceipt;

public final class ArtifactReceiptService {
    private ArtifactReceiptService() {}

    private static String filename(Path artifact) {
        Objects.requireNonNull(artifact, "artifact");
        Path name = artifact.getFileName();
        return ArtifactReceipt.validateFilename(name == null ? null : name.toString());
    }

    public static ArtifactReceipt observe(Path artifact, Clock clock) throws IOException {
        String name = filename(artifact);
        Objects.requireNonNull(clock, "clock");
        var measurement = ArtifactSha256.measure(artifact);
        return new ArtifactReceipt(name, measurement.bytes(), measurement.sha256(),
                clock.instant(), ArtifactReceipt.Provenance.LOCAL_READ_SHA256);
    }

    public record Verification(ArtifactReceipt expected, String actualFilename,
                               ArtifactSha256.Measurement actual) {
        public Verification {
            Objects.requireNonNull(expected, "expected");
            ArtifactReceipt.validateFilename(actualFilename);
            Objects.requireNonNull(actual, "actual");
        }
        public boolean filenameMatches() { return expected.filename().equals(actualFilename); }
        public boolean sizeMatches() { return expected.bytes() == actual.bytes(); }
        public boolean digestMatches() { return expected.sha256().equals(actual.sha256()); }
        public boolean matches() { return filenameMatches() && sizeMatches() && digestMatches(); }
    }

    public static Verification verify(Path artifact, ArtifactReceipt expected) throws IOException {
        Objects.requireNonNull(expected, "expected");
        String name = filename(artifact);
        return new Verification(expected, name, ArtifactSha256.measure(artifact));
    }
}
