package com.atsj.survey.service;

import com.atsj.survey.domain.FullSurveyBatch;
import com.atsj.survey.domain.RouteDecision;
import com.atsj.survey.domain.SourceCategory;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.domain.TypedSubmission;
import com.atsj.survey.error.SurveyInputException;

public final class ExternalIntakeService {
    public static RouteDecision plan(String sourceText, SurveyRecord raw)
            throws SurveyInputException {
        SourceCategory source;
        try {
            source = SourceCategory.fromExternal(sourceText);
        } catch (IllegalArgumentException cause) {
            throw new SurveyInputException(cause.getMessage(), cause);
        }

        String status = FullSurveyBatch.status(raw);
        if (!"VALID".equals(status)) {
            throw new SurveyInputException(status);
        }

        TypedSubmission submission = TypedSubmissionService.prepareAllFrom(source, raw)[0];
        return RoutingService.plan(submission);
    }
}
