package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.time.Instant;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.RemediationReview;
import com.atsj.survey.service.RemediationWorkItem;
import com.atsj.survey.service.RemediationWorkItem.Action;
import com.atsj.survey.service.RemediationWorkItem.Decision;

public final class RemediationLifecycleDemo {
    private static Decision decide(Action action, String actor, String reason, String at) {
        return new Decision(action, actor, reason, Instant.parse(at));
    }

    public static void main(String[] args) throws IOException {
        if (args.length != 4) throw new IllegalArgumentException("Provide trusted root, manifest, review ID and scenario");
        String scenario = args[3];
        if (!scenario.equals("walkthrough") && !scenario.equals("direct")
                && !scenario.equals("backdated") && !scenario.equals("terminal"))
            throw new IllegalArgumentException("REMEDIATION_UNKNOWN_SCENARIO");
        new RemediationWorkItem.Key(args[2], 2);
        var report = ManifestValidationReport.validate(Path.of(args[1]), Path.of(args[0]));
        var review = RemediationReview.from(report, 1);
        System.out.println("totalIssues=" + review.totalIssues());
        System.out.println("selected=" + review.items().size());
        if (review.items().isEmpty()) return;
        var initial = RemediationWorkItem.open(args[2], review.items().getFirst());
        System.out.println("scope=" + initial.key().reviewId() + " line=" + initial.key().line()
                + " category=" + initial.issue().category() + " originalStatus=" + initial.issue().row().status());
        System.out.println("initialState=" + initial.state());
        var start = decide(Action.BEGIN_REVIEW, "reviewer01", "Inspect reported issue", "2026-12-17T09:00:00Z");
        var defer = decide(Action.DEFER, "reviewer01", "Await additional context", "2026-12-17T09:15:00Z");
        var resume = decide(Action.RESUME, "reviewer02", "Review additional context", "2026-12-17T10:00:00Z");
        var complete = decide(Action.COMPLETE_REVIEW, "reviewer02", "Document review disposition", "2026-12-17T10:30:00Z");
        if (scenario.equals("direct")) {
            initial.apply(complete);
            return;
        }
        var started = initial.apply(start);
        if (scenario.equals("backdated")) {
            started.apply(decide(Action.DEFER, "reviewer01", "Backdated example", "2026-12-17T08:59:00Z"));
            return;
        }
        var deferred = started.apply(defer);
        var resumed = deferred.apply(resume);
        var finished = resumed.apply(complete);
        if (scenario.equals("terminal")) {
            finished.apply(start);
            return;
        }
        int index = 0;
        for (var event : finished.history()) {
            var decision = event.decision();
            System.out.println("event=" + (++index) + " from=" + event.from() + " action=" + decision.action()
                    + " to=" + event.to() + " actor=" + decision.actor() + " at=" + decision.at()
                    + " reason=" + decision.reason());
        }
        System.out.println("priorState=" + initial.state());
        System.out.println("priorHistory=" + initial.history().size());
        System.out.println("finalState=" + finished.state());
        System.out.println("finalHistory=" + finished.history().size());
        System.out.println("originalStatus=" + finished.issue().row().status());
        System.out.println("repairPerformed=false");
    }
}
