package com.atsj.survey.cli;

import com.atsj.survey.domain.RouteDecision;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ExternalIntakeService;

public class IntakeDemo {
    public static void main(String[] args) {
        SurveyRecord[] rows = {
                new SurveyRecord("SUR-801", 0, 400L, 0, 0),
                new SurveyRecord("SUR-802", 100, 400L, 0, 0),
                new SurveyRecord("SUR-803", 1, 100L, 0, 0)
        };
        String[] sources = {"IMPORT", "IMPORT", "UNKNOWN"};
        int accepted = 0, rejected = 0, attempted = 0;

        for (int i = 0; i < rows.length; i++) {
            try {
                RouteDecision result = ExternalIntakeService.plan(sources[i], rows[i]);
                System.out.println("ACCEPT " + result.getSurveyId() + " | "
                        + result.getQueue() + " | " + result.getPriority());
                accepted++;
            } catch (SurveyInputException e) {
                System.out.println("REJECT row " + i + " | " + e.getCode());
                rejected++;
            } finally {
                attempted++;
            }
        }
        System.out.println("Attempted=" + attempted + " Accepted=" + accepted + " Rejected=" + rejected);
    }
}
