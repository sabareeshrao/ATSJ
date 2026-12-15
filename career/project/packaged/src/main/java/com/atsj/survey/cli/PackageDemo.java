package com.atsj.survey.cli;

import com.atsj.survey.domain.RouteDecision;
import com.atsj.survey.domain.SourceCategory;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.domain.TypedSubmission;
import com.atsj.survey.service.RoutingService;
import com.atsj.survey.service.TypedSubmissionService;

public class PackageDemo {
    public static void main(String[] args) {
        SurveyRecord raw = new SurveyRecord("SUR-701", 100, 400L, 0, 0);
        TypedSubmission submission = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, raw)[0];
        RouteDecision decision = RoutingService.plan(submission);
        System.out.println(decision.getSurveyId() + " | " + decision.getQueue() + " | " + decision.getPriority());
        System.out.println(com.atsj.survey.domain.SourceCategory.MANUAL);
    }
}
