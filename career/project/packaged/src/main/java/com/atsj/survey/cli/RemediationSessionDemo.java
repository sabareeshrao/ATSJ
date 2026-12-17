package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.time.Instant;
import java.util.List;
import java.util.Set;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.BatchRequestManifest;
import com.atsj.survey.service.RemediationReview;
import com.atsj.survey.service.RemediationSession;
import com.atsj.survey.service.RemediationSession.*;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class RemediationSessionDemo {
    private static final Instant AT = Instant.parse("2026-12-17T10:00:00Z");
    private static final Set<String> SCENARIOS = Set.of("success", "conflict", "duplicate", "foreign",
            "unknown", "illegal", "backdated", "empty");

    private static Command command(Key key, int revision, Action action, Instant at) {
        return new Command(key, revision, new Decision(action, "reviewer01", "Inspect selected issue", at));
    }
    private static void print(String label, RemediationSession session) {
        for (var item : session.items()) {
            System.out.println(label + " line=" + item.key().line() + " state=" + item.state()
                    + " revision=" + item.history().size() + " status=" + item.issue().row().status());
        }
    }
    public static void main(String[] args) throws IOException {
        if (args.length != 5) throw new IllegalArgumentException("Provide trusted root, manifest, scope, limit and scenario");
        new Key(args[2], 2);
        int limit = Integer.parseInt(args[3]);
        RemediationReview.validateLimit(limit);
        String scenario = args[4];
        if (!SCENARIOS.contains(scenario)) throw new IllegalArgumentException("SESSION_UNKNOWN_SCENARIO");
        var report = ManifestValidationReport.validate(Path.of(args[1]), Path.of(args[0]));
        var original = RemediationSession.open(args[2], RemediationReview.from(report, limit));
        System.out.println("scope=" + original.reviewId() + " total=" + original.totalIssues()
                + " selected=" + original.items().size() + " omitted=" + original.omitted());
        List<Command> commands;
        if (scenario.equals("empty")) {
            commands = List.of();
        } else {
            if (original.items().size() < 2) {
                System.out.println("insufficientSelected=true");
                return;
            }
            Key first = original.items().get(0).key();
            Key second = original.items().get(1).key();
            if (scenario.equals("backdated")) {
                original = ((Applied) original.applyBatch(List.of(command(second, 0, Action.BEGIN_REVIEW, AT)))).session();
            }
            var begin = command(first, 0, Action.BEGIN_REVIEW, AT);
            Command next = switch (scenario) {
                case "success" -> command(second, 0, Action.BEGIN_REVIEW, AT);
                case "conflict" -> command(second, 1, Action.BEGIN_REVIEW, AT);
                case "duplicate" -> command(first, 1, Action.DEFER, AT);
                case "foreign" -> command(new Key(args[2].equals("OTHER") ? "DIFFERENT" : "OTHER", second.line()), 0, Action.BEGIN_REVIEW, AT);
                case "unknown" -> command(absent(original), 0, Action.BEGIN_REVIEW, AT);
                case "illegal" -> command(second, 0, Action.COMPLETE_REVIEW, AT);
                case "backdated" -> command(second, 1, Action.DEFER, AT.minusSeconds(1));
                default -> throw new IllegalStateException("Unreachable scenario");
            };
            commands = List.of(begin, next);
        }
        print("before", original);
        var result = original.applyBatch(commands);
        switch (result) {
            case Applied applied -> {
                System.out.println("result=APPLIED count=" + applied.appliedCount());
                print("after", applied.session());
            }
            case Rejected rejected -> System.out.println("result=REJECTED index=" + rejected.index()
                    + " line=" + rejected.key().line() + " reason=" + rejected.reason());
        }
        print("original", original);
        System.out.println("repairPerformed=false");
    }
    private static Key absent(RemediationSession session) {
        for (int i = 2; i <= BatchRequestManifest.MAX_ROWS + 1; i++) {
            Key key = new Key(session.reviewId(), i);
            if (session.find(key).isEmpty()) return key;
        }
        throw new IllegalArgumentException("No unselected key in session");
    }
}
