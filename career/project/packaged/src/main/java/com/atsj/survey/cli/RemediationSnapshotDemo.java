package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.RemediationReview;
import com.atsj.survey.service.RemediationSession;
import com.atsj.survey.service.RemediationSessionSummary;
import com.atsj.survey.service.RemediationSnapshotCodec;
import com.atsj.survey.service.DecisionCommandFile;
import com.atsj.survey.service.DecisionCommandApplication;
import com.atsj.survey.service.DecisionCommandApplication.*;
import com.atsj.survey.service.RemediationWorkItem.Key;

public final class RemediationSnapshotDemo {
    private static void print(RemediationSession session) {
        var summary = RemediationSessionSummary.from(session);
        System.out.println("scope=" + session.reviewId() + " total=" + session.totalIssues()
                + " selected=" + summary.selected() + " omitted=" + summary.omitted()
                + " decisions=" + summary.acceptedDecisions());
        for (var item : session.items()) {
            System.out.println("item=" + item.key().line() + " state=" + item.state()
                    + " revision=" + item.history().size() + " status=" + item.issue().row().status());
        }
        System.out.println("repairPerformed=false");
    }
    public static void main(String[] args) throws IOException {
        if (args.length == 0) throw new IllegalArgumentException("Use start, inspect or apply");
        switch (args[0]) {
            case "start" -> {
                if (args.length != 6) throw new IllegalArgumentException("start root manifest scope limit output");
                new Key(args[3], 2);
                int limit = Integer.parseInt(args[4]);
                RemediationReview.validateLimit(limit);
                var report = ManifestValidationReport.validate(Path.of(args[2]), Path.of(args[1]));
                var session = RemediationSession.open(args[3], RemediationReview.from(report, limit));
                RemediationSnapshotCodec.publish(session, Path.of(args[5]));
                System.out.println("result=CREATED");
                print(session);
            }
            case "inspect" -> {
                if (args.length != 2) throw new IllegalArgumentException("inspect snapshot");
                var session = RemediationSnapshotCodec.read(Path.of(args[1]));
                System.out.println("result=RESTORED");
                print(session);
            }
            case "apply" -> {
                if (args.length != 4) throw new IllegalArgumentException("apply snapshot commands new-snapshot");
                var session = RemediationSnapshotCodec.read(Path.of(args[1]));
                var result = DecisionCommandApplication.apply(session, DecisionCommandFile.read(Path.of(args[2])));
                switch (result) {
                    case Applied accepted -> {
                        RemediationSnapshotCodec.publish(accepted.session(), Path.of(args[3]));
                        System.out.println("result=APPLIED count=" + accepted.count());
                        print(accepted.session());
                    }
                    case FileRejected error -> {
                        System.out.println("result=FILE_REJECTED code=" + error.code());
                        print(session);
                        System.exit(2);
                    }
                    case RowsRejected error -> {
                        System.out.println("result=ROWS_REJECTED count=" + error.rows().size());
                        for (var row : error.rows()) System.out.println("invalid commandLine=" + row.line() + " code=" + row.code());
                        print(session);
                        System.exit(2);
                    }
                    case BatchRejected error -> {
                        System.out.println("result=BATCH_REJECTED commandLine=" + error.physicalLine()
                                + " item=" + error.key().line() + " reason=" + error.reason());
                        print(session);
                        System.exit(2);
                    }
                }
            }
            default -> throw new IllegalArgumentException("SNAPSHOT_UNKNOWN_OPERATION");
        }
    }
}
