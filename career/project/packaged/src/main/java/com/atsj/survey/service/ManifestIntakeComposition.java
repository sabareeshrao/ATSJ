package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.Objects;

/** Plain Java composition root; edge adapters choose settings and store lifetime explicitly. */
public final class ManifestIntakeComposition {
    private ManifestIntakeComposition() {}

    public static Session local(ManifestIntakeSettings settings) {
        Objects.requireNonNull(settings, "settings");
        return withPort(settings, new LocalSurveyBatchAdapter(new BatchSurveyStore()));
    }

    /** Uses the supplied versioned port; its owner retains lifecycle and consistency responsibility. */
    public static Session withPort(ManifestIntakeSettings settings, VersionedSurveyBatchPort port) {
        return new Session(settings, port);
    }

    public static final class Session {
        private final ManifestIntakeSettings settings;
        private final VersionedSurveyBatchPort port;
        private final ManifestIntakeService intake;
        private final ManifestIntakeUseCase useCase;

        private Session(ManifestIntakeSettings settings, VersionedSurveyBatchPort port) {
            this.settings = Objects.requireNonNull(settings, "settings");
            this.port = Objects.requireNonNull(port, "port");
            this.intake = new ManifestIntakeService(new ParallelManifestIntake(port, settings.workers()));
            this.useCase = new ManifestIntakeUseCase(intake);
        }

        public ManifestIntakeSettings settings() { return settings; }

        public ManifestIntakeReceipt importFileIfVersion(Path path, long expected) throws InterruptedException {
            return intake.importFileIfVersion(path, expected);
        }

        public ManifestIntakeResult execute(ManifestIntakeRequest request) throws InterruptedException {
            return useCase.execute(request);
        }

        public VersionedSurveyBatchPort.VersionedSnapshot snapshot() {
            return port.versionedSnapshot();
        }
    }
}
