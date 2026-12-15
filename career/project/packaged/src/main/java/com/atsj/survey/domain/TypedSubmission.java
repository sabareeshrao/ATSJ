package com.atsj.survey.domain;

public final class TypedSubmission {
    private final AcceptedSurvey survey;
    private final SourceCategory source;

    public TypedSubmission(AcceptedSurvey survey, SourceCategory source) {
        if (survey == null) throw new IllegalArgumentException("MISSING_ACCEPTED_SURVEY");
        if (source == null) throw new IllegalArgumentException("INVALID_SOURCE");
        this.survey = survey;
        this.source = source;
    }
    public AcceptedSurvey getSurvey() { return survey; }
    public SourceCategory getSource() { return source; }
}
