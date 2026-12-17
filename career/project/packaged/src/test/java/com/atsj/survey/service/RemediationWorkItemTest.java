package com.atsj.survey.service;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.Code;
import com.atsj.survey.service.ManifestValidationReport.Row;
import com.atsj.survey.service.ManifestValidationReport.Status;
import com.atsj.survey.service.RemediationReview.Category;
import com.atsj.survey.service.RemediationWorkItem.Action;
import com.atsj.survey.service.RemediationWorkItem.State;
import com.atsj.survey.service.RemediationWorkItem.Decision;
import com.atsj.survey.service.RemediationWorkItem.Transition;

public final class RemediationWorkItemTest {
    private static int checks;
    private static final Instant AT = Instant.parse("2026-12-17T09:00:00Z");
    @FunctionalInterface private interface Attempt { void run() throws Exception; }

    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        checks++;
        System.out.println("PASS " + label);
    }
    private static void rejects(Class<? extends Exception> type, Attempt action, String label) throws Exception {
        try { action.run(); }
        catch (Exception ex) { check(type.isInstance(ex), label + " (" + ex.getClass().getSimpleName() + ")"); return; }
        throw new AssertionError("Expected rejection: " + label);
    }

    private static RemediationReview.Item issue() {
        return new RemediationReview.Item(Category.PATH_REVIEW,
                new Row(7, Status.REJECTED, Code.REQUEST_PATH_POLICY, Optional.empty()));
    }
    private static RemediationWorkItem open() { return RemediationWorkItem.open("REVIEW-46", issue()); }
    private static Decision decision(Action action, Instant at) { return new Decision(action, "reviewer01", "Review context", at); }

    private static void history() throws Exception {
        var initial = open();
        var start = initial.apply(decision(Action.BEGIN_REVIEW, AT));
        var defer = start.apply(decision(Action.DEFER, AT.plusSeconds(1)));
        var resume = defer.apply(decision(Action.RESUME, AT.plusSeconds(2)));
        var finish = resume.apply(decision(Action.COMPLETE_REVIEW, AT.plusSeconds(3)));
        check(initial.state() == State.OPEN && initial.history().isEmpty(), "Initial snapshot remains open");
        check(start.state() == State.IN_REVIEW && start.history().size() == 1, "Started snapshot preserved");
        check(defer.state() == State.DEFERRED && defer.history().size() == 2, "Deferred snapshot preserved");
        check(resume.state() == State.IN_REVIEW && resume.history().size() == 3, "Resumed snapshot preserved");
        check(finish.state() == State.REVIEWED && finish.history().size() == 4, "Reviewed disposition complete");
        check(finish.history().stream().map(Transition::from).toList().equals(List.of(State.OPEN, State.IN_REVIEW, State.DEFERRED, State.IN_REVIEW)), "Exact predecessor states");
        check(finish.history().stream().map(Transition::to).toList().equals(List.of(State.IN_REVIEW, State.DEFERRED, State.IN_REVIEW, State.REVIEWED)), "Exact successor states");
        check(finish.history().stream().map(e -> e.decision().action()).toList().equals(List.of(Action.BEGIN_REVIEW, Action.DEFER, Action.RESUME, Action.COMPLETE_REVIEW)), "Exact accepted decision order");
        check(finish.history().getLast().decision().at().equals(AT.plusSeconds(3)), "Explicit decision time retained");
        check(finish.history().getFirst().decision().actor().equals("reviewer01") && finish.history().getFirst().decision().reason().equals("Review context"), "Actor and reason retained");
        check(finish.key().equals(initial.key()) && finish.issue().equals(initial.issue()), "Stable scoped key and original issue across snapshots");
        check(finish.issue().row().status() == Status.REJECTED && finish.issue().row().code() == Code.REQUEST_PATH_POLICY, "Reviewed does not mean repaired");
        rejects(UnsupportedOperationException.class, () -> finish.history().clear(), "History exposed immutably");
        check(!initial.key().equals(RemediationWorkItem.open("REVIEW-47", issue()).key()), "Same physical line in another review has another key");
    }

    private static State expected(State state, Action action) {
        if (state == State.OPEN && action == Action.BEGIN_REVIEW) return State.IN_REVIEW;
        if (state == State.IN_REVIEW && action == Action.DEFER) return State.DEFERRED;
        if (state == State.IN_REVIEW && action == Action.COMPLETE_REVIEW) return State.REVIEWED;
        if (state == State.DEFERRED && action == Action.RESUME) return State.IN_REVIEW;
        return null;
    }

    private static void matrix() throws Exception {
        var open = open();
        var inReview = open.apply(decision(Action.BEGIN_REVIEW, AT));
        var deferred = inReview.apply(decision(Action.DEFER, AT));
        var reviewed = inReview.apply(decision(Action.COMPLETE_REVIEW, AT));
        for (var snapshot : List.of(open, inReview, deferred, reviewed)) {
            for (Action action : Action.values()) {
                var target = expected(snapshot.state(), action);
                int size = snapshot.history().size();
                if (target == null) {
                    rejects(IllegalStateException.class, () -> snapshot.apply(decision(action, AT)),
                            "Reject " + snapshot.state() + " / " + action);
                } else {
                    var next = snapshot.apply(decision(action, AT));
                    check(next.state() == target && next.history().size() == size + 1,
                            "Allow " + snapshot.state() + " / " + action + " -> " + target);
                }
                check(snapshot.history().size() == size, "Prior history unchanged for " + snapshot.state() + " / " + action);
            }
        }
    }

    private static void metadataAndOrdering() throws Exception {
        var start = open().apply(decision(Action.BEGIN_REVIEW, AT));
        rejects(IllegalArgumentException.class, () -> start.apply(decision(Action.DEFER, AT.minusSeconds(1))), "Backdated decision rejected");
        check(start.state() == State.IN_REVIEW && start.history().size() == 1, "Rejected timestamp does not change snapshot");
        check(start.apply(decision(Action.DEFER, AT)).state() == State.DEFERRED, "Equal timestamp accepted");
        rejects(NullPointerException.class, () -> start.apply(null), "Null decision rejected");
        rejects(NullPointerException.class, () -> RemediationWorkItem.open("R46", null), "Null issue rejected");
        rejects(IllegalArgumentException.class, () -> RemediationWorkItem.open("lowercase", issue()), "Invalid review ID rejected");
        rejects(IllegalArgumentException.class, () -> new RemediationWorkItem.Key("R46", 1), "Header line is not work-item key");
        rejects(IllegalArgumentException.class, () -> new RemediationWorkItem.Key("R46", 258), "Out-of-range line rejected");
        check(new RemediationWorkItem.Key("R46", 257).line() == 257, "Maximum physical line accepted");
        rejects(IllegalArgumentException.class, () -> new Decision(Action.DEFER, "bad actor", "Reason", AT), "Malformed actor rejected");
        rejects(IllegalArgumentException.class, () -> new Decision(Action.DEFER, "", "Reason", AT), "Blank actor rejected");
        rejects(IllegalArgumentException.class, () -> new Decision(Action.DEFER, "a".repeat(65), "Reason", AT), "Overlength actor rejected");
        rejects(IllegalArgumentException.class, () -> new Decision(Action.DEFER, "a", "   ", AT), "Blank reason rejected");
        rejects(IllegalArgumentException.class, () -> new Decision(Action.DEFER, "a", "first\nsecond", AT), "Control characters rejected");
        rejects(IllegalArgumentException.class, () -> new Decision(Action.DEFER, "a", "x".repeat(241), AT), "Overlength reason rejected");
        rejects(IllegalArgumentException.class, () -> new Decision(Action.DEFER, "a", String.valueOf((char)0xD800), AT), "Unpaired surrogate rejected");
        check(new Decision(Action.DEFER, "a", "  తెలుగు 😀  ", AT).reason().equals("తెలుగు 😀"), "Unicode reason trimmed without loss");
        check(new Decision(Action.DEFER, "a", "😀".repeat(240), AT).reason().codePointCount(0, 480) == 240, "Reason bound counts Unicode code points");
        rejects(NullPointerException.class, () -> new Decision(null, "a", "Reason", AT), "Null action rejected");
        rejects(NullPointerException.class, () -> new Decision(Action.DEFER, "a", "Reason", null), "Null timestamp rejected");
        rejects(IllegalArgumentException.class, () -> new Transition(State.OPEN, State.REVIEWED, decision(Action.BEGIN_REVIEW, AT)), "Cannot forge allowed action with incorrect target");
    }

    public static void main(String[] args) throws Exception {
        history();
        matrix();
        metadataAndOrdering();
        System.out.println(checks + " checks passed");
    }
}
