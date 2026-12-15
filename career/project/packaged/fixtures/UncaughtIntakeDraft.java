package com.atsj.survey.cli;

import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.RoutingService;
import com.atsj.survey.service.TypedSubmissionService;

public class UncaughtIntakeDraft {
    public static void main(String[] args) {
        SurveyRecord[] rows = {
                new SurveyRecord("SUR-801", 0, 400L, 0, 0),
                new SurveyRecord("SUR-802", 100, 400L, 0, 0)
        };
        for (SurveyRecord row : rows) {
            System.out.println("Attempt " + row.id);
            var submission = TypedSubmissionService.prepareExternal("IMPORT", row)[0];
            var decision = RoutingService.plan(submission);
            System.out.println(decision.getSurveyId() + " | " + decision.getQueue());
        }
    }
}
