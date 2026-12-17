package com.atsj.survey.service;

import java.util.Collections;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import com.atsj.survey.service.RemediationWorkItem.Decision;
import com.atsj.survey.service.RemediationWorkItem.Key;

public final class RemediationSession {
    public record Command(Key key, int expectedRevision, Decision decision) {
        public Command {
            Objects.requireNonNull(key, "key");
            Objects.requireNonNull(decision, "decision");
            if (expectedRevision < 0) throw new IllegalArgumentException("SESSION_NEGATIVE_REVISION");
        }
    }
    public enum Rejection {
        FOREIGN_SCOPE, UNKNOWN_KEY, DUPLICATE_KEY, REVISION_CONFLICT, INVALID_TRANSITION, BACKDATED_DECISION
    }
    public sealed interface BatchResult permits Applied, Rejected {}
    public record Applied(RemediationSession session, int appliedCount) implements BatchResult {
        public Applied {
            Objects.requireNonNull(session, "session");
            if (appliedCount < 0 || appliedCount > session.items.size())
                throw new IllegalArgumentException("SESSION_APPLIED_RANGE");
        }
    }
    public record Rejected(int index, Key key, Rejection reason) implements BatchResult {
        public Rejected {
            if (index < 0 || index >= BatchRequestManifest.MAX_ROWS)
                throw new IllegalArgumentException("SESSION_REJECTION_INDEX");
            Objects.requireNonNull(key, "key");
            Objects.requireNonNull(reason, "reason");
        }
    }

    private final String reviewId;
    private final int totalIssues;
    private final Map<Key, RemediationWorkItem> items;

    private RemediationSession(String reviewId, int totalIssues, Map<Key, RemediationWorkItem> items) {
        this.reviewId = reviewId;
        this.totalIssues = totalIssues;
        this.items = Collections.unmodifiableMap(new LinkedHashMap<>(items));
    }

    public static RemediationSession open(String reviewId, RemediationReview review) {
        Objects.requireNonNull(review, "review");
        new Key(reviewId, 2); // Validate scope even when the selected review is empty.
        var ordered = new LinkedHashMap<Key, RemediationWorkItem>();
        for (var issue : review.items()) {
            var item = RemediationWorkItem.open(reviewId, issue);
            if (ordered.putIfAbsent(item.key(), item) != null)
                throw new IllegalArgumentException("SESSION_DUPLICATE_ITEM");
        }
        return new RemediationSession(reviewId, review.totalIssues(), ordered);
    }

    public String reviewId() { return reviewId; }
    public int totalIssues() { return totalIssues; }
    public int omitted() { return totalIssues - items.size(); }
    public List<RemediationWorkItem> items() { return List.copyOf(items.values()); }
    public Optional<RemediationWorkItem> find(Key key) {
        return Optional.ofNullable(items.get(Objects.requireNonNull(key, "key")));
    }

    public BatchResult applyBatch(List<Command> commands) {
        Objects.requireNonNull(commands, "commands");
        if (commands.size() > BatchRequestManifest.MAX_ROWS)
            throw new IllegalArgumentException("SESSION_BATCH_LIMIT");
        var input = List.copyOf(commands);
        if (input.isEmpty()) return new Applied(this, 0);

        var staged = new LinkedHashMap<>(items);
        var seen = new HashSet<Key>();
        for (int index = 0; index < input.size(); index++) {
            Command cmd = input.get(index);
            Key key = cmd.key();
            if (!reviewId.equals(key.reviewId()))
                return new Rejected(index, key, Rejection.FOREIGN_SCOPE);
            var current = staged.get(key);
            if (current == null) return new Rejected(index, key, Rejection.UNKNOWN_KEY);
            if (!seen.add(key)) return new Rejected(index, key, Rejection.DUPLICATE_KEY);
            if (current.history().size() != cmd.expectedRevision())
                return new Rejected(index, key, Rejection.REVISION_CONFLICT);
            try {
                staged.put(key, current.apply(cmd.decision()));
            } catch (IllegalStateException ex) {
                if (!"REMEDIATION_TRANSITION_NOT_ALLOWED".equals(ex.getMessage())) throw ex;
                return new Rejected(index, key, Rejection.INVALID_TRANSITION);
            } catch (IllegalArgumentException ex) {
                if (!"REMEDIATION_DECISION_BACKDATED".equals(ex.getMessage())) throw ex;
                return new Rejected(index, key, Rejection.BACKDATED_DECISION);
            }
        }
        return new Applied(new RemediationSession(reviewId, totalIssues, staged), input.size());
    }

    // Only fully validated immutable work items may enter a restored session.
    static RemediationSession restored(String reviewId, int totalIssues, List<RemediationWorkItem> restored) {
        new Key(reviewId, 2);
        var input = List.copyOf(restored);
        if (totalIssues < input.size() || totalIssues > BatchRequestManifest.MAX_ROWS)
            throw new IllegalArgumentException("SESSION_RESTORE_COUNTS");
        var ordered = new LinkedHashMap<Key, RemediationWorkItem>();
        RemediationWorkItem prior = null;
        for (var item : input) {
            if (!reviewId.equals(item.key().reviewId())
                    || item.key().line() != item.issue().row().line()
                    || ordered.putIfAbsent(item.key(), item) != null)
                throw new IllegalArgumentException("SESSION_RESTORE_KEY");
            if (prior != null) {
                int comparison = Integer.compare(prior.issue().category().priority(), item.issue().category().priority());
                if (comparison > 0 || (comparison == 0 && prior.key().line() >= item.key().line()))
                    throw new IllegalArgumentException("SESSION_RESTORE_ORDER");
            }
            prior = item;
        }
        return new RemediationSession(reviewId, totalIssues, ordered);
    }
}
