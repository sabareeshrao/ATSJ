package com.atsj.survey.service;

import java.util.List;
import java.util.Optional;

public record SurveyReviewReport(List<SurveyReviewValue> matches) {
    public SurveyReviewReport {
        matches = List.copyOf(matches);
    }

    public int size() { return matches.size(); }

    public Optional<SurveyReviewValue> first() {
        return matches.stream().findFirst();
    }

    public List<String> ids() {
        return matches.stream().map(SurveyReviewValue::id).toList();
    }
}
