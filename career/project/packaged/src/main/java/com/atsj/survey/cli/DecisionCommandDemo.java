package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.RemediationReview;
import com.atsj.survey.service.RemediationSession;
import com.atsj.survey.service.DecisionCommandFile;
import com.atsj.survey.service.DecisionCommandApplication;
import com.atsj.survey.service.DecisionCommandApplication.*;
import com.atsj.survey.service.RemediationSessionSummary;
import com.atsj.survey.service.RemediationWorkItem.Key;

public final class DecisionCommandDemo {
    private static void print(String label, RemediationSession session) {
        for (var item : session.items()) {
            System.out.println(label + " item=" + item.key().line() + " state=" + item.state()
                    + " revision=" + item.history().size() + " status=" + item.issue().row().status());
        }
    }
    public static void main(String[] args) throws IOException {
        if (args.length != 5) throw new IllegalArgumentException("Provide trusted root, manifest, scope, selection limit and command file");
        new Key(args[2], 2);
        int limit = Integer.parseInt(args[3]);
        RemediationReview.validateLimit(limit);
        var parsed = DecisionCommandFile.read(Path.of(args[4]));
        var report = ManifestValidationReport.validate(Path.of(args[1]), Path.of(args[0]));
        var session = RemediationSession.open(args[2], RemediationReview.from(report, limit));
        System.out.println("scope=" + session.reviewId() + " total=" + session.totalIssues()
                + " selected=" + session.items().size() + " omitted=" + session.omitted());
        print("before", session);
        Result result = DecisionCommandApplication.apply(session, parsed);
        switch (result) {
            case FileRejected rejected -> System.out.println("result=FILE_REJECTED code=" + rejected.code());
            case RowsRejected rejected -> {
                System.out.println("result=ROWS_REJECTED count=" + rejected.rows().size());
                for (var row : rejected.rows())
                    System.out.println("invalid commandLine=" + row.line() + " code=" + row.code());
            }
            case BatchRejected rejected -> System.out.println("result=BATCH_REJECTED commandLine=" + rejected.physicalLine()
                    + " scope=" + rejected.key().reviewId() + " item=" + rejected.key().line() + " reason=" + rejected.reason());
            case Applied accepted -> {
                System.out.println("result=APPLIED count=" + accepted.count());
                print("after", accepted.session());
                System.out.println("acceptedDecisions=" + RemediationSessionSummary.from(accepted.session()).acceptedDecisions());
                for (var item : accepted.session().items()) {
                    for (var transition : item.history()) {
                        var d = transition.decision();
                        System.out.println("decision item=" + item.key().line() + " action=" + d.action()
                                + " actor=" + d.actor() + " at=" + d.at() + " reason=" + d.reason());
                    }
                }
            }
        }
        print("original", session);
        System.out.println("repairPerformed=false");
        if (!(result instanceof Applied)) System.exit(2);
    }
}
