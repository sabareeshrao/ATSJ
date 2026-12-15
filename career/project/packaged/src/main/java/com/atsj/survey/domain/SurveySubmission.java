package com.atsj.survey.domain;

public final class SurveySubmission {
    private final AcceptedSurvey survey;
    private final String source;

    public SurveySubmission(AcceptedSurvey survey) {
        this(survey, "MANUAL");
    }
    public SurveySubmission(AcceptedSurvey survey, String source) {
        if (survey == null) throw new IllegalArgumentException("MISSING_ACCEPTED_SURVEY");
        if (source == null || source.isBlank()) throw new IllegalArgumentException("INVALID_SOURCE");
        this.survey = survey;
        this.source = source;
    }
    public AcceptedSurvey getSurvey() { return survey; }
    public String getSource() { return source; }
}
