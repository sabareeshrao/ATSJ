package com.atsj.survey.service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.regex.Pattern;

public final class RemediationWorkItem {
    public enum Action { BEGIN_REVIEW, DEFER, RESUME, COMPLETE_REVIEW }
    public enum State {
        OPEN, IN_REVIEW, DEFERRED, REVIEWED;

        private State advance(Action action) {
            return switch (this) {
                case OPEN -> action == Action.BEGIN_REVIEW ? IN_REVIEW : invalid();
                case IN_REVIEW -> switch (action) {
                    case DEFER -> DEFERRED;
                    case COMPLETE_REVIEW -> REVIEWED;
                    default -> invalid();
                };
                case DEFERRED -> action == Action.RESUME ? IN_REVIEW : invalid();
                case REVIEWED -> invalid();
            };
        }

        private static State invalid() {
            throw new IllegalStateException("REMEDIATION_TRANSITION_NOT_ALLOWED");
        }
    }

    private static final Pattern REVIEW_ID = Pattern.compile("[A-Z0-9][A-Z0-9-]{0,31}");
    private static final Pattern ACTOR_ID = Pattern.compile("[A-Za-z0-9][A-Za-z0-9._-]{0,63}");

    public record Key(String reviewId, int line) {
        public Key {
            if (reviewId == null || !REVIEW_ID.matcher(reviewId).matches())
                throw new IllegalArgumentException("REMEDIATION_REVIEW_ID");
            if (line < 2 || line > BatchRequestManifest.MAX_ROWS + 1)
                throw new IllegalArgumentException("REMEDIATION_KEY_LINE");
        }
    }

    public record Decision(Action action, String actor, String reason, Instant at) {
        public Decision {
            Objects.requireNonNull(action, "action");
            Objects.requireNonNull(at, "at");
            if (actor == null || !ACTOR_ID.matcher(actor).matches())
                throw new IllegalArgumentException("REMEDIATION_ACTOR");
            if (reason == null || reason.codePoints().anyMatch(cp -> Character.isISOControl(cp)
                    || Character.getType(cp) == Character.SURROGATE))
                throw new IllegalArgumentException("REMEDIATION_REASON");
            reason = reason.strip();
            if (reason.isBlank() || reason.codePointCount(0, reason.length()) > 240)
                throw new IllegalArgumentException("REMEDIATION_REASON");
        }
    }

    public record Transition(State from, State to, Decision decision) {
        public Transition {
            Objects.requireNonNull(from, "from");
            Objects.requireNonNull(to, "to");
            Objects.requireNonNull(decision, "decision");
            if (from.advance(decision.action()) != to)
                throw new IllegalArgumentException("REMEDIATION_TRANSITION_INCONSISTENT");
        }
    }

    private final Key key;
    private final RemediationReview.Item issue;
    private final State state;
    private final List<Transition> history;

    private RemediationWorkItem(Key key, RemediationReview.Item issue, State state, List<Transition> history) {
        this.key = key;
        this.issue = issue;
        this.state = state;
        this.history = List.copyOf(history);
    }

    public static RemediationWorkItem open(String reviewId, RemediationReview.Item issue) {
        Objects.requireNonNull(issue, "issue");
        return new RemediationWorkItem(new Key(reviewId, issue.row().line()), issue, State.OPEN, List.of());
    }

    public Key key() { return key; }
    public RemediationReview.Item issue() { return issue; }
    public State state() { return state; }
    public List<Transition> history() { return history; }

    public RemediationWorkItem apply(Decision decision) {
        Objects.requireNonNull(decision, "decision");
        State next = state.advance(decision.action());
        if (!history.isEmpty() && decision.at().isBefore(history.getLast().decision().at()))
            throw new IllegalArgumentException("REMEDIATION_DECISION_BACKDATED");
        List<Transition> updated = new ArrayList<>(history);
        updated.add(new Transition(state, next, decision));
        return new RemediationWorkItem(key, issue, next, updated);
    }
}
