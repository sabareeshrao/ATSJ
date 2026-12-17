package com.atsj.survey.service;

import java.io.IOException;
import java.io.StringWriter;
import java.io.Writer;
import java.nio.charset.StandardCharsets;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.*;
import com.atsj.survey.service.RemediationSession.*;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class RemediationAuditTest {
    private static int checks;
    private static final Instant AT = Instant.parse("2026-12-17T10:00:00Z");
    private static final String HEADER = "reviewId,line,category,originalStatus,revision,fromState,toState,action,actor,reason,at\r\n";
    @FunctionalInterface private interface Attempt { void run() throws Exception; }
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        checks++;
        System.out.println("PASS " + label);
    }
    private static void rejects(Class<? extends Exception> type, Attempt attempt, String label) throws Exception {
        try { attempt.run(); }
        catch (Exception ex) { check(type.isInstance(ex), label + " (" + ex.getClass().getSimpleName() + ")"); return; }
        throw new AssertionError("Expected rejection: " + label);
    }
    private static Row row(int line, Status status, Code code) {
        return new Row(line,status,code,Optional.empty());
    }
    private static ManifestValidationReport report() {
        return new ManifestValidationReport(List.of(
                row(2,Status.ARTIFACT_IO_ERROR,Code.ARTIFACT_IO_ERROR),
                row(3,Status.INVALID_RECEIPT,Code.INVALID_RECEIPT),
                row(4,Status.REJECTED,Code.REQUEST_PATH_POLICY),
                row(5,Status.REJECTED,Code.REQUEST_ROW_COLUMNS)));
    }
    private static RemediationSession open(int limit) {
        return RemediationSession.open("R48", RemediationReview.from(report(),limit));
    }
    private static Command command(int line, int rev, Action action, String reason, Instant time) {
        return new Command(new Key("R48",line), rev, new Decision(action,"qa",reason,time));
    }
    private static RemediationSession apply(RemediationSession s, Command... commands) {
        return ((Applied) s.applyBatch(List.of(commands))).session();
    }
    private static RemediationSession progressed(RemediationSession s) {
        var started = apply(s, command(5,0,Action.BEGIN_REVIEW,"Second",AT.minusSeconds(1)),
                command(4,0,Action.BEGIN_REVIEW,"Inspect, \"source\" తెలుగు 😀",AT));
        return apply(started, command(4,1,Action.COMPLETE_REVIEW,"Disposition",AT.plusSeconds(1)),
                command(5,1,Action.DEFER,"Wait",AT));
    }
    private static String render(RemediationSession s) throws IOException {
        var buffer = new StringWriter();
        RemediationAuditCsv.write(s,buffer);
        return buffer.toString();
    }
    private static void summary() throws Exception {
        var original = open(3);
        var next = progressed(original);
        var before = RemediationSessionSummary.from(original);
        var after = RemediationSessionSummary.from(next);
        check(before.reviewId().equals("R48"),"Summary retains scope");
        check(after.totalIssues() == 4 && after.selected() == 3 && after.omitted() == 1,"Selected plus omitted equals total");
        check(before.states().get(State.OPEN) == 3 && before.acceptedDecisions() == 0,"Before snapshot counts");
        check(after.states().size() == State.values().length,"All state keys included");
        check(after.states().get(State.OPEN) == 1 && after.states().get(State.IN_REVIEW) == 0
                && after.states().get(State.DEFERRED) == 1 && after.states().get(State.REVIEWED) == 1,"Exact four state counters");
        check(after.states().values().stream().mapToInt(Integer::intValue).sum() == after.selected(),"State count reconciliation");
        check(after.acceptedDecisions() == 4,"Sum revisions counts all four accepted decisions");
        check(before.states().get(State.OPEN) == 3 && before.acceptedDecisions() == 0,"Original summary remains immutable");
        rejects(UnsupportedOperationException.class, () -> after.states().clear(),"State map cannot be mutated");
        var result = next.applyBatch(List.of(command(3,0,Action.BEGIN_REVIEW,"Staged",AT),
                command(4,0,Action.BEGIN_REVIEW,"Stale",AT)));
        check(result instanceof Rejected r && r.reason() == Rejection.REVISION_CONFLICT,"Rejected after valid staged command");
        check(RemediationSessionSummary.from(next).acceptedDecisions() == 4,"Rejection contributes no accepted decision");
        check(next.find(new Key("R48",3)).orElseThrow().state() == State.OPEN,"Staged third decision not committed");
        rejects(NullPointerException.class, () -> RemediationSessionSummary.from(null),"Null session rejected");
    }
    private static void audit() throws Exception {
        var initial = open(3);
        var session = progressed(initial);
        String expected = HEADER
                + "R48,4,PATH_REVIEW,REJECTED,1,OPEN,IN_REVIEW,BEGIN_REVIEW,qa,\"Inspect, \"\"source\"\" తెలుగు 😀\",2026-12-17T10:00:00Z\r\n"
                + "R48,4,PATH_REVIEW,REJECTED,2,IN_REVIEW,REVIEWED,COMPLETE_REVIEW,qa,\"Disposition\",2026-12-17T10:00:01Z\r\n"
                + "R48,5,MANIFEST_FORMAT,REJECTED,1,OPEN,IN_REVIEW,BEGIN_REVIEW,qa,\"Second\",2026-12-17T09:59:59Z\r\n"
                + "R48,5,MANIFEST_FORMAT,REJECTED,2,IN_REVIEW,DEFERRED,DEFER,qa,\"Wait\",2026-12-17T10:00:00Z\r\n";
        check(render(session).equals(expected),"Exact CSV, escaped Unicode reason, ordered revisions and original status");
        check(render(session).equals(render(session)),"Identical snapshot is deterministic");
        check(render(initial).equals(HEADER),"Prior snapshot audit remains header only");
        check(render(session).lines().count() == RemediationSessionSummary.from(session).acceptedDecisions() + 1,"Audit row count reconciles to revisions");
        check(render(open(0)).equals(HEADER),"Zero selection header only");
        check(render(RemediationSession.open("R48",RemediationReview.from(new ManifestValidationReport(List.of()),3))).equals(HEADER),"Empty report header only");
        var zero = RemediationSessionSummary.from(open(0));
        check(zero.totalIssues() == 4 && zero.omitted() == 4 && zero.selected() == 0 && zero.acceptedDecisions() == 0,"Zero selection summary retains omitted");
        check(zero.states().values().stream().allMatch(v -> v == 0),"All empty state counters zero");
        rejects(NullPointerException.class, () -> RemediationAuditCsv.write(null,new StringWriter()),"Null session rejected by writer");
        rejects(NullPointerException.class, () -> RemediationAuditCsv.write(session,null),"Null writer rejected");

        class FailingWriter extends Writer {
            boolean closed;
            public void write(char[] buf,int offset,int len) throws IOException { throw new IOException("AUDIT_WRITE_FAILED"); }
            public void flush() {}
            public void close() { closed = true; }
        }
        var failure = new FailingWriter();
        rejects(IOException.class, () -> RemediationAuditCsv.write(session,failure),"Writer failure propagates");
        check(!failure.closed,"Caller owns writer on failure");
    }
    private static void publication() throws Exception {
        var dir = Files.createTempDirectory("atsj-audit-test-");
        var path = dir.resolve("audit.csv");
        var session = progressed(open(3));
        try {
            check(RemediationAuditCsv.publish(session,path).equals(path.toAbsolutePath()),"Publish returns created path");
            byte[] before = Files.readAllBytes(path);
            check(new String(before,StandardCharsets.UTF_8).equals(render(session)),"UTF-8 file byte parity");
            rejects(FileAlreadyExistsException.class, () -> RemediationAuditCsv.publish(open(3),path),"No-clobber collision rejected");
            check(java.util.Arrays.equals(before, Files.readAllBytes(path)),"Existing audit bytes unchanged");
            try (var entries = Files.list(dir)) {
                check(entries.toList().equals(List.of(path)),"No leaked staging files");
            }
        } finally {
            Files.deleteIfExists(path);
            Files.deleteIfExists(dir);
        }
    }
    private static void maximum() throws Exception {
        var rows = new ArrayList<Row>();
        for (int line=2;line<=257;line++) rows.add(row(line,Status.REJECTED,Code.REQUEST_PATH_POLICY));
        var original = RemediationSession.open("R48",RemediationReview.from(new ManifestValidationReport(rows),256));
        var commands = new ArrayList<Command>();
        for (int line=257;line>=2;line--) commands.add(command(line,0,Action.BEGIN_REVIEW,"Begin",AT));
        var active = ((Applied) original.applyBatch(commands)).session();
        commands.clear();
        for (int line=2;line<=257;line++) commands.add(command(line,1,Action.COMPLETE_REVIEW,"Done",AT));
        var done = ((Applied) active.applyBatch(commands)).session();
        var stats = RemediationSessionSummary.from(done);
        check(stats.states().get(State.REVIEWED) == 256 && stats.acceptedDecisions() == 512,"Maximum selected items and 512 accepted revisions");
        var csv = render(done).lines().toList();
        check(csv.size() == 513,"Maximum audit includes all 512 decisions");
        check(csv.get(1).startsWith("R48,2,") && csv.get(512).startsWith("R48,257,"),"Stable first and last item despite reverse command order");
        check(RemediationSessionSummary.from(original).acceptedDecisions() == 0 && render(original).equals(HEADER),"Original maximum snapshot unchanged");
    }
    public static void main(String[] args) throws Exception {
        summary();
        audit();
        publication();
        maximum();
        System.out.println(checks + " checks passed");
    }
}
