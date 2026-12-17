package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.time.Instant;
import java.util.List;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.RemediationReview;
import com.atsj.survey.service.RemediationSession;
import com.atsj.survey.service.RemediationSession.*;
import com.atsj.survey.service.RemediationSessionSummary;
import com.atsj.survey.service.RemediationAuditCsv;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class RemediationAuditDemo {
    private static Command command(Key key, int rev, Action action, String actor, String reason, String at) {
        return new Command(key, rev, new Decision(action, actor, reason, Instant.parse(at)));
    }
    private static RemediationSession apply(RemediationSession session, Command... commands) {
        if (session.applyBatch(List.of(commands)) instanceof Applied accepted) return accepted.session();
        throw new IllegalStateException("AUDIT_DEMO_UNEXPECTED_REJECTION");
    }

    public static void main(String[] args) throws IOException {
        if (args.length != 6) throw new IllegalArgumentException("Provide trusted root, manifest, scope, limit, scenario and new audit path");
        new Key(args[2], 2);
        int limit = Integer.parseInt(args[3]);
        RemediationReview.validateLimit(limit);
        String scenario = args[4];
        if (!scenario.equals("walkthrough") && !scenario.equals("empty"))
            throw new IllegalArgumentException("AUDIT_UNKNOWN_SCENARIO");
        var report = ManifestValidationReport.validate(Path.of(args[1]), Path.of(args[0]));
        var original = RemediationSession.open(args[2], RemediationReview.from(report, limit));
        var session = original;
        Rejected rejected = null;
        if (scenario.equals("walkthrough")) {
            if (session.items().size() < 3) throw new IllegalArgumentException("AUDIT_REQUIRES_THREE_SELECTED");
            Key first = session.items().get(0).key();
            Key second = session.items().get(1).key();
            Key third = session.items().get(2).key();
            session = apply(session,
                    command(first, 0, Action.BEGIN_REVIEW, "reviewer01", "Inspect, \"source\" — తెలుగు 😀", "2026-12-17T10:00:00Z"),
                    command(second, 0, Action.BEGIN_REVIEW, "reviewer02", "Inspect mismatch", "2026-12-17T09:00:00Z"));
            session = apply(session,
                    command(first, 1, Action.DEFER, "reviewer01", "Await context", "2026-12-17T10:15:00Z"),
                    command(second, 1, Action.DEFER, "reviewer02", "Await receipt", "2026-12-17T09:15:00Z"));
            session = apply(session, command(first, 2, Action.RESUME, "reviewer01", "Context arrived", "2026-12-17T10:30:00Z"));
            session = apply(session, command(first, 3, Action.COMPLETE_REVIEW, "reviewer01", "Review disposition", "2026-12-17T10:45:00Z"));
            var result = session.applyBatch(List.of(
                    command(third, 0, Action.BEGIN_REVIEW, "reviewer03", "Stage then reject", "2026-12-17T11:00:00Z"),
                    command(first, 0, Action.BEGIN_REVIEW, "reviewer03", "Stale request", "2026-12-17T11:00:00Z")));
            if (!(result instanceof Rejected failure) || failure.reason() != Rejection.REVISION_CONFLICT)
                throw new IllegalStateException("AUDIT_DEMO_EXPECTED_CONFLICT");
            rejected = failure;
        }

        var summary = RemediationSessionSummary.from(session);
        Path destination = RemediationAuditCsv.publish(session, Path.of(args[5]));
        System.out.println("audit=" + destination.getFileName());
        System.out.println("scope=" + summary.reviewId());
        System.out.println("totalIssues=" + summary.totalIssues());
        System.out.println("selected=" + summary.selected());
        System.out.println("omitted=" + summary.omitted());
        for (State state : State.values()) System.out.println(state + "=" + summary.states().get(state));
        System.out.println("acceptedDecisions=" + summary.acceptedDecisions());
        System.out.println("priorAcceptedDecisions=" + RemediationSessionSummary.from(original).acceptedDecisions());
        if (rejected != null) System.out.println("rejectedAttempt=" + rejected.reason() + " index=" + rejected.index());
        for (var item : session.items()) {
            System.out.println("item=" + item.key().line() + " state=" + item.state()
                    + " revision=" + item.history().size() + " status=" + item.issue().row().status());
        }
        System.out.println("repairPerformed=false");
    }
}
