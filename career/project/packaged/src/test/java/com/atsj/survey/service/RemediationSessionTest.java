package com.atsj.survey.service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.*;
import com.atsj.survey.service.RemediationSession.*;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class RemediationSessionTest {
    private static int checks;
    private static final Instant AT = Instant.parse("2026-12-17T10:00:00Z");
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
        return new Row(line, status, code, Optional.empty());
    }
    private static ManifestValidationReport report() {
        return new ManifestValidationReport(List.of(
                row(2, Status.ARTIFACT_IO_ERROR, Code.ARTIFACT_IO_ERROR),
                row(3, Status.INVALID_RECEIPT, Code.INVALID_RECEIPT),
                row(4, Status.REJECTED, Code.REQUEST_PATH_POLICY),
                row(5, Status.REJECTED, Code.REQUEST_ROW_COLUMNS)));
    }
    private static RemediationSession open() { return RemediationSession.open("R47", RemediationReview.from(report(), 3)); }
    private static Key key(int line) { return new Key("R47", line); }
    private static Command command(Key key, int revision, Action action, Instant at) {
        return new Command(key, revision, new Decision(action, "qa", "Review evidence", at));
    }
    private static Command begin(int line) { return command(key(line), 0, Action.BEGIN_REVIEW, AT); }
    private static RemediationWorkItem item(RemediationSession session, int line) { return session.find(key(line)).orElseThrow(); }
    private static List<Integer> lines(RemediationSession session) {
        return session.items().stream().map(x -> x.key().line()).toList();
    }

    private static void selectionAndLookup() throws Exception {
        var s = open();
        check(s.reviewId().equals("R47"), "Scope retained");
        check(s.totalIssues() == 4 && s.omitted() == 1 && s.items().size() == 3, "Total selected and omitted reconcile");
        check(lines(s).equals(List.of(4,5,3)), "Priority order retained by ordered map");
        check(item(s,4).key().equals(key(4)), "Exact value-equal key finds selected item");
        check(s.find(new Key("OTHER",4)).isEmpty(), "Same line in other scope not found");
        check(s.find(key(2)).isEmpty(), "Omitted key not found");
        check(s.items().stream().allMatch(x -> x.state() == State.OPEN && x.history().isEmpty()), "Initial items independently OPEN");
        rejects(UnsupportedOperationException.class, () -> s.items().clear(), "Exposed item list immutable");
        rejects(NullPointerException.class, () -> s.find(null), "Null key rejected");
        rejects(NullPointerException.class, () -> RemediationSession.open("R47", null), "Null prioritized review rejected");
        var noIssues = RemediationReview.from(new ManifestValidationReport(List.of()), 0);
        rejects(IllegalArgumentException.class, () -> RemediationSession.open("bad", noIssues), "Empty session still validates scope");
        var none = RemediationSession.open("R47", noIssues);
        check(none.items().isEmpty() && none.totalIssues() == 0 && none.omitted() == 0, "No issues empty session");
        var zero = RemediationSession.open("R47", RemediationReview.from(report(), 0));
        check(zero.items().isEmpty() && zero.omitted() == 4, "Zero limit retains omitted count");
        var noop = (Applied) zero.applyBatch(List.of());
        check(noop.session() == zero && noop.appliedCount() == 0, "Empty batch is same snapshot no-op");
    }
    private static void successful() {
        var s = open();
        var success = (Applied) s.applyBatch(List.of(begin(5), begin(4)));
        var next = success.session();
        check(success.appliedCount() == 2 && next != s, "Two commands publish a new snapshot");
        check(lines(next).equals(lines(s)), "Update order does not reorder priority list");
        check(item(next,5).state() == State.IN_REVIEW && item(next,4).state() == State.IN_REVIEW, "Both independent decisions applied");
        check(item(next,4).history().size() == 1 && item(next,5).history().size() == 1, "Both revisions increment once");
        check(item(s,4).state() == State.OPEN && item(s,5).state() == State.OPEN, "Old states unchanged");
        check(item(s,4).history().isEmpty() && item(s,5).history().isEmpty(), "Old histories unchanged");
        check(item(next,3) == item(s,3), "Untouched immutable snapshot reused");
        check(next.omitted() == s.omitted() && next.totalIssues() == s.totalIssues(), "Counts immutable across updates");
        var finished = ((Applied) next.applyBatch(List.of(command(key(4),1,Action.COMPLETE_REVIEW,AT)))).session();
        check(item(finished,4).state() == State.REVIEWED && item(finished,4).history().size() == 2, "Further command uses current item revision");
        check(item(next,4).state() == State.IN_REVIEW && item(next,4).history().size() == 1, "Earlier accepted snapshot retained");
        check(item(finished,4).issue().row().status() == Status.REJECTED, "Reviewed is not repaired");
        check(((Rejected) next.applyBatch(List.of(begin(4)))).reason() == Rejection.REVISION_CONFLICT, "Retry of original command rejected as stale");
    }
    private static void rejected(RemediationSession s, List<Command> cmds, int index, Rejection expected, String label) {
        var before = s.items();
        var result = s.applyBatch(cmds);
        check(result instanceof Rejected, label + " typed rejection");
        var rejection = (Rejected) result;
        check(rejection.index() == index && rejection.key().equals(cmds.get(index).key()) && rejection.reason() == expected, label + " exact failure index/key/reason");
        check(s.items().equals(before), label + " original snapshots unchanged");
        check(s.items().stream().allMatch(x -> before.stream().anyMatch(y -> y == x)), label + " no partial update escaped");
    }
    private static void conflicts() {
        var s = open();
        rejected(s, List.of(begin(4),command(key(5),1,Action.BEGIN_REVIEW,AT)),1,Rejection.REVISION_CONFLICT,"Stale revision after valid first command");
        rejected(s, List.of(begin(4),command(key(4),1,Action.DEFER,AT)),1,Rejection.DUPLICATE_KEY,"Duplicate command");
        rejected(s, List.of(begin(4),command(new Key("OTHER",5),0,Action.BEGIN_REVIEW,AT)),1,Rejection.FOREIGN_SCOPE,"Foreign scope");
        rejected(s, List.of(begin(4),begin(2)),1,Rejection.UNKNOWN_KEY,"Unselected key");
        rejected(s, List.of(begin(4),command(key(5),0,Action.COMPLETE_REVIEW,AT)),1,Rejection.INVALID_TRANSITION,"Illegal later transition");
        var seeded = ((Applied) s.applyBatch(List.of(begin(5)))).session();
        rejected(seeded,List.of(begin(4),command(key(5),1,Action.DEFER,AT.minusSeconds(1))),1,Rejection.BACKDATED_DECISION,"Backdated later decision");
        check(item(seeded,4).state() == State.OPEN && item(seeded,5).history().size() == 1,"Backdated rejection retains earlier seed only");
        rejected(s, List.of(command(key(5),3,Action.COMPLETE_REVIEW,AT),begin(4)),0,Rejection.REVISION_CONFLICT,"Fail first, revision checked before transition");
    }
    private static void boundaries() throws Exception {
        var s = open();
        rejects(NullPointerException.class, () -> s.applyBatch(null), "Null batch malformed");
        rejects(NullPointerException.class, () -> s.applyBatch(Arrays.asList(begin(4),null)), "Null command rejected before staging");
        rejects(IllegalArgumentException.class, () -> new Command(key(4),-1,begin(4).decision()), "Negative revision rejected");
        rejects(NullPointerException.class, () -> new Command(null,0,begin(4).decision()), "Null command key rejected");
        rejects(NullPointerException.class, () -> new Command(key(4),0,null), "Null decision rejected");
        rejects(IllegalArgumentException.class, () -> new Applied(s,4), "Impossible applied count rejected");
        rejects(IllegalArgumentException.class, () -> new Rejected(256,key(4),Rejection.UNKNOWN_KEY), "Impossible rejection index rejected");
        var tooMany = new ArrayList<Command>();
        for (int i = 0; i < 257; i++) tooMany.add(begin(4));
        rejects(IllegalArgumentException.class, () -> s.applyBatch(tooMany), "Batch over manifest bound rejected");
        var rows = new ArrayList<Row>();
        for (int line = 2; line < 258; line++) rows.add(row(line,Status.REJECTED,Code.REQUEST_PATH_POLICY));
        var all = RemediationSession.open("R47", RemediationReview.from(new ManifestValidationReport(rows),256));
        var commands = new ArrayList<Command>();
        for (int line = 257; line >= 2; line--) commands.add(begin(line));
        var applied = (Applied) all.applyBatch(commands);
        check(applied.appliedCount() == 256 && applied.session().omitted() == 0, "Maximum 256 distinct commands accepted");
        check(lines(applied.session()).equals(lines(all)), "Reverse command order leaves maximum session sorted");
        check(applied.session().items().stream().allMatch(x -> x.history().size() == 1 && x.state() == State.IN_REVIEW), "Maximum batch all states and revisions correct");
        check(all.items().stream().allMatch(x -> x.history().isEmpty() && x.state() == State.OPEN), "Maximum original snapshot independent");
        commands.clear();
        check(applied.session().items().size() == 256, "Input list modification does not change result");
    }
    public static void main(String[] args) throws Exception {
        selectionAndLookup();
        successful();
        conflicts();
        boundaries();
        System.out.println(checks + " checks passed");
    }
}
