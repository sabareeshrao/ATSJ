package com.atsj.survey.service;

/** Immutable validated application startup settings; no environment access here. */
public record ManifestIntakeSettings(int workers) {
    public static final String PROPERTY = "atsj.intake.workers";
    public static final String ENVIRONMENT = "ATSJ_INTAKE_WORKERS";
    public static final String INVALID = "INVALID_INTAKE_WORKERS";

    public ManifestIntakeSettings {
        if (workers < 1 || workers > 4) throw new IllegalArgumentException(INVALID);
    }

    public static ManifestIntakeSettings defaults() {
        return new ManifestIntakeSettings(2);
    }

    /** Explicit property wins over environment; only absence permits fallback. */
    public static ManifestIntakeSettings resolve(String property, String environment) {
        String effective = property != null ? property : environment;
        if (effective == null) return defaults();
        // Exactly one ASCII digit within the supported bounds. No silent trimming or fallback.
        if (effective.length() != 1 || effective.charAt(0) < '1' || effective.charAt(0) > '4')
            throw new IllegalArgumentException(INVALID);
        return new ManifestIntakeSettings(effective.charAt(0) - '0');
    }
}
