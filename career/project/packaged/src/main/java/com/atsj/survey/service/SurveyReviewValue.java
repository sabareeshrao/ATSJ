package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;

public record SurveyReviewValue(String id, int images, long bytes) {
    public SurveyReviewValue {
        if (id == null || id.isBlank()) throw new IllegalArgumentException("INVALID_ID");
        if (images <= 0) throw new IllegalArgumentException("INVALID_COUNT");
        if (bytes < 0) throw new IllegalArgumentException("INVALID_BYTES");
    }

    public static SurveyReviewValue from(AcceptedSurvey survey) {
        if (survey == null) throw new IllegalArgumentException("MISSING_ACCEPTED_SURVEY");
        return new SurveyReviewValue(survey.getId(), survey.getCount(), survey.getBytes());
    }
}
