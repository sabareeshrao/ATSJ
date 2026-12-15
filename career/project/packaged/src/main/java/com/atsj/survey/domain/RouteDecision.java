package com.atsj.survey.domain;

public final class RouteDecision {
    private final String surveyId;
    private final String queue;
    private final String priority;

    public RouteDecision(String surveyId, String queue, String priority) {
        this.surveyId = surveyId;
        this.queue = queue;
        this.priority = priority;
    }
    public String getSurveyId() { return surveyId; }
    public String getQueue() { return queue; }
    public String getPriority() { return priority; }
}
