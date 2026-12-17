package com.atsj.survey.service;

import java.nio.file.Path;

/** Application request for a trusted local manifest path and same-session expected version. */
public record ManifestIntakeRequest(Path path, long expectedVersion) {
    public ManifestIntakeRequest {
        if (path == null || path.toString().isBlank())
            throw new IllegalArgumentException("INVALID_MANIFEST_PATH");
        if (expectedVersion < 0)
            throw new IllegalArgumentException("INVALID_EXPECTED_VERSION");
    }
}
