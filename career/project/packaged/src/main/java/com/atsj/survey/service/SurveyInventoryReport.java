package com.atsj.survey.service;

import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyInventoryReport {
    private final SurveySnapshotSource source;

    public SurveyInventoryReport(SurveySnapshotSource source) {
        if (source == null) throw new IllegalArgumentException("MISSING_SNAPSHOT_SOURCE");
        this.source = source;
    }

    public long totalImages() {
        List<AcceptedSurvey> surveys = source.snapshot();
        long total = 0L;
        for (AcceptedSurvey survey : surveys) {
            total += survey.getCount();
        }
        return total;
    }
}
