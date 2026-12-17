package com.atsj.survey.service;

import java.util.Objects;

/** Transport-independent conditional application operation built on the existing receipt boundary. */
public final class ManifestIntakeUseCase {
    private final ManifestIntakeService intake;

    public ManifestIntakeUseCase(ManifestIntakeService intake) {
        this.intake = Objects.requireNonNull(intake, "intake");
    }

    public ManifestIntakeResult execute(ManifestIntakeRequest request) throws InterruptedException {
        Objects.requireNonNull(request, "request");
        // Exactly one existing intake operation; no retry or post-failure state inference.
        return ManifestIntakeResult.fromReceipt(intake.importFileIfVersion(request.path(), request.expectedVersion()));
    }
}
