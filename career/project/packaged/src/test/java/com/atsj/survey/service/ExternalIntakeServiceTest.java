package com.atsj.survey.service;

import com.atsj.survey.domain.RouteDecision;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.error.SurveyInputException;

public class ExternalIntakeServiceTest {
    private static int passed;

    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }

    private static SurveyInputException rejection(String source, SurveyRecord raw,
                                                  String code) {
        try {
            ExternalIntakeService.plan(source, raw);
            throw new AssertionError("Expected " + code);
        } catch (SurveyInputException e) {
            check(code.equals(e.getCode()), code);
            return e;
        }
    }

    public static void main(String[] args) throws SurveyInputException {
        SurveyRecord valid = new SurveyRecord("SUR-810", 100, 400L, 0, 0);
        RouteDecision route = ExternalIntakeService.plan("IMPORT", valid);
        check("SUR-810".equals(route.getSurveyId()), "survey identity");
        check("BULK".equals(route.getQueue()), "import route");
        check("HIGH".equals(route.getPriority()), "inclusive threshold");
        check("REVIEW".equals(ExternalIntakeService.plan("MANUAL", valid).getQueue()),
                "manual route");
        check("PARTNER_CHECK".equals(ExternalIntakeService.plan("PARTNER", valid).getQueue()),
                "partner route");
        SurveyInputException sourceError = rejection("OTHER", valid, "UNKNOWN_SOURCE");
        check(sourceError.getCause() instanceof IllegalArgumentException, "parser cause retained");
        check(sourceError.getCause().getCause() instanceof IllegalArgumentException,
                "original enum cause retained");
        rejection(null, valid, "INVALID_SOURCE");
        rejection(" ", valid, "INVALID_SOURCE");
        rejection("IMPORT", null, "MISSING_RECORD");
        rejection("IMPORT", new SurveyRecord("", 1, 1L, 0, 0), "INVALID_ID");
        SurveyInputException countError = rejection("IMPORT",
                new SurveyRecord("SUR-811", 0, 1L, 0, 0), "INVALID_COUNT");
        check(countError.getCause() == null, "no invented cause for status rejection");
        rejection("IMPORT", new SurveyRecord("SUR-811", 1, -1L, 0, 0), "INVALID_BYTES");
        rejection("IMPORT", new SurveyRecord("SUR-811", 1, 1L, Double.NaN, 0), "INVALID_LATITUDE");
        rejection("IMPORT", new SurveyRecord("SUR-811", 1, 1L, 0, 181), "INVALID_LONGITUDE");
        rejection("OTHER", null, "UNKNOWN_SOURCE");
        check("BULK".equals(ExternalIntakeService.plan("IMPORT", valid).getQueue()),
                "valid request after rejection");
        System.out.println(passed + " checks passed");
    }
}
