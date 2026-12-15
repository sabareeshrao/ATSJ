package com.atsj.survey.service;

import com.atsj.survey.domain.RouteDecision;
import com.atsj.survey.domain.SourceCategory;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.domain.TypedSubmission;

public class RoutingServiceTest {
    private static int passed;
    private static void check(String label, boolean ok) {
        if (!ok) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }
    private static RouteDecision plan(SourceCategory source, int count) {
        SurveyRecord raw = new SurveyRecord("SUR-702", count, 400L, 0, 0);
        TypedSubmission submission = TypedSubmissionService.prepareAllFrom(source, raw)[0];
        return RoutingService.plan(submission);
    }
    public static void main(String[] args) {
        check("manual review", plan(SourceCategory.MANUAL, 100).getQueue().equals("REVIEW"));
        check("import bulk", plan(SourceCategory.IMPORT, 100).getQueue().equals("BULK"));
        check("partner check", plan(SourceCategory.PARTNER, 100).getQueue().equals("PARTNER_CHECK"));
        check("import 99 normal", plan(SourceCategory.IMPORT, 99).getPriority().equals("NORMAL"));
        check("import 100 high", plan(SourceCategory.IMPORT, 100).getPriority().equals("HIGH"));
        check("partner normal", plan(SourceCategory.PARTNER, 100).getPriority().equals("NORMAL"));
        check("manual normal", plan(SourceCategory.MANUAL, 100).getPriority().equals("NORMAL"));
        check("survey identity", plan(SourceCategory.IMPORT, 100).getSurveyId().equals("SUR-702"));
        check("internal policy accessible in service package", RoutePolicy.queue(SourceCategory.IMPORT).equals("BULK"));
        boolean missing = false;
        try { RoutingService.plan(null); }
        catch (IllegalArgumentException e) { missing = "MISSING_SUBMISSION".equals(e.getMessage()); }
        check("missing submission", missing);
        boolean invalid = false;
        try { plan(SourceCategory.IMPORT, 0); }
        catch (IllegalArgumentException e) { invalid = "INVALID_COUNT".equals(e.getMessage()); }
        check("invalid record rejected before routing", invalid);
        System.out.println(passed + " checks passed");
    }
}
