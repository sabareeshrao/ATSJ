package com.atsj.survey.cli;

import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.ExternalIntakeService;

public class UncheckedCallerDraft {
    public static void main(String[] args) {
        ExternalIntakeService.plan("IMPORT", new SurveyRecord("SUR-803", 100, 400L, 0, 0));
    }
}
