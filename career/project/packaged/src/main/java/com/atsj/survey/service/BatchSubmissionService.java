package com.atsj.survey.service;

import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.domain.SurveySubmission;

public final class BatchSubmissionService {
    public static SurveySubmission[] prepareAll(SurveyRecord... records) {
        return prepareAllFrom("MANUAL", records);
    }
    public static SurveySubmission[] prepareAllFrom(String source, SurveyRecord... records) {
        if (source == null || source.isBlank()) throw new IllegalArgumentException("INVALID_SOURCE");
        if (records == null) throw new IllegalArgumentException("MISSING_ARRAY");
        SurveySubmission[] result = new SurveySubmission[records.length];
        for (int i = 0; i < records.length; i++) {
            result[i] = SubmissionService.prepare(records[i], source);
        }
        return result;
    }
}
