package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.RouteDecision;
import com.atsj.survey.domain.SourceCategory;
import com.atsj.survey.domain.TypedSubmission;

public final class RoutingService {
    public static RouteDecision plan(TypedSubmission submission) {
        if (submission == null) throw new IllegalArgumentException("MISSING_SUBMISSION");
        AcceptedSurvey survey = submission.getSurvey();
        SourceCategory source = submission.getSource();
        return new RouteDecision(survey.getId(), RoutePolicy.queue(source),
                RoutePolicy.priority(source, survey.getCount()));
    }
}
