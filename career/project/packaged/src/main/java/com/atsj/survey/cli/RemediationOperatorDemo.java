package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.service.RemediationOperatorWorkflow;
import com.atsj.survey.service.RemediationOperatorWorkflow.*;
import com.atsj.survey.service.DecisionCommandApplication;

public final class RemediationOperatorDemo {
    private static void verified(String operation, Verified result) {
        var summary = result.summary();
        System.out.println("result=" + operation);
        System.out.println("root=" + result.root());
        System.out.println("tip=" + result.entry().fingerprint());
        System.out.println("scope=" + summary.reviewId() + " total=" + summary.totalIssues()
                + " selected=" + summary.selected() + " omitted=" + summary.omitted());
        System.out.println("edges=" + result.proof().edges() + " decisions=" + summary.acceptedDecisions());
        for (var item : result.entry().session().items())
            System.out.println("item=" + item.key().line() + " state=" + item.state()
                    + " revision=" + item.history().size() + " original=" + item.issue().row().status());
        System.out.println("repairPerformed=false");
    }
    private static int render(String success, Outcome outcome) {
        switch (outcome) {
            case Verified v -> { verified(success, v); return 0; }
            case BoundaryRejected r -> System.out.println("result=REJECTED code=" + r.code() + " fingerprint=" + r.fingerprint());
            case AncestryRejected r -> {
                var f = r.failure();
                System.out.println("result=ANCESTRY_REJECTED code=" + f.code() + " verifiedEdges=" + f.verifiedEdges());
                System.out.println("fingerprint=" + f.fingerprint() + " detail=" + f.detail());
            }
            case CommandRejected r -> {
                switch (r.failure()) {
                    case DecisionCommandApplication.FileRejected f -> System.out.println("result=FILE_REJECTED code=" + f.code());
                    case DecisionCommandApplication.RowsRejected rows -> {
                        System.out.println("result=ROWS_REJECTED count=" + rows.rows().size());
                        for (var row : rows.rows()) System.out.println("commandLine=" + row.line() + " code=" + row.code());
                    }
                    case DecisionCommandApplication.BatchRejected b -> System.out.println("result=BATCH_REJECTED commandLine="
                            + b.physicalLine() + " item=" + b.key().line() + " reason=" + b.reason());
                    case DecisionCommandApplication.Applied ignored -> throw new IllegalStateException("OPERATOR_UNEXPECTED_APPLIED");
                }
            }
        }
        return 2;
    }
    private static void args(String[] args, int size) {
        if (args.length != size) throw new IllegalArgumentException("OPERATOR_ARGUMENTS");
    }
    public static void main(String[] args) {
        try {
            if (args.length == 0) throw new IllegalArgumentException("OPERATOR_ARGUMENTS");
            int exit = switch (args[0]) {
                case "start" -> {
                    args(args, 6);
                    yield render("STARTED", RemediationOperatorWorkflow.start(Path.of(args[1]), Path.of(args[2]),
                            args[3], Integer.parseInt(args[4]), Path.of(args[5])));
                }
                case "inspect" -> {
                    args(args, 5);
                    yield render("VERIFIED", RemediationOperatorWorkflow.inspect(Path.of(args[1]), args[2], args[3], Integer.parseInt(args[4])));
                }
                case "advance" -> {
                    args(args, 6);
                    yield render("ADVANCED", RemediationOperatorWorkflow.advance(Path.of(args[1]), args[2], args[3],
                            Integer.parseInt(args[4]), Path.of(args[5])));
                }
                case "audit" -> {
                    args(args, 6);
                    yield render("AUDIT_WRITTEN", RemediationOperatorWorkflow.audit(Path.of(args[1]), args[2], args[3],
                            Integer.parseInt(args[4]), Path.of(args[5])));
                }
                default -> throw new IllegalArgumentException("OPERATOR_UNKNOWN_OPERATION");
            };
            if (exit != 0) System.exit(exit);
        } catch (IOException ex) {
            System.out.println("result=OPERATOR_IO_FAILURE type=" + ex.getClass().getSimpleName());
            System.exit(2);
        } catch (IllegalArgumentException ex) {
            System.out.println("result=OPERATOR_INPUT_REJECTED " + ex.getMessage());
            System.exit(2);
        }
    }
}
