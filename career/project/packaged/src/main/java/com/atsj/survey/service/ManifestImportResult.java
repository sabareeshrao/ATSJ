package com.atsj.survey.service;

import java.util.List;

public final class ManifestImportResult {
    private final List<ManifestRowOutcome> outcomes;

    ManifestImportResult(List<ManifestRowOutcome> outcomes) {
        this.outcomes = List.copyOf(outcomes);
    }

    public List<ManifestRowOutcome> getOutcomes() { return outcomes; }
    public int getAttempted() { return outcomes.size(); }
    public int getAccepted() {
        int count = 0;
        for (ManifestRowOutcome outcome : outcomes) {
            if (outcome.isAccepted()) count++;
        }
        return count;
    }
    public int getRejected() { return getAttempted() - getAccepted(); }
}
