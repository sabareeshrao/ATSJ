package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;

/**
 * Local in-process registry with one synchronization boundary for reads and writes.
 * Each operation is atomic relative to other operations on this instance; not a database transaction.
 */
public final class BatchSurveyStore implements SurveyStore {
    public enum Operation { INSERT, REPLACE }

    public record Change(Operation operation, AcceptedSurvey survey) {
        public Change {
            Objects.requireNonNull(operation, "MISSING_OPERATION");
            Objects.requireNonNull(survey, "MISSING_ACCEPTED_SURVEY");
        }
    }

    public enum Reason { NULL_CHANGE, REPEATED_BATCH_ID, ALREADY_REGISTERED, NOT_REGISTERED }

    public sealed interface Result permits Applied, Rejected {}
    public record Applied(int inserted, int replaced, int total) implements Result {}
    public record Rejected(int index, String id, Reason reason) implements Result {}

    // All accesses to current and its mutable contents use this private monitor.
    private final Object monitor = new Object();
    private SurveyRegistry current = new SurveyRegistry();

    @Override public boolean register(AcceptedSurvey survey) {
        synchronized (monitor) { return current.register(survey); }
    }
    @Override public boolean update(AcceptedSurvey replacement) {
        synchronized (monitor) { return current.update(replacement); }
    }
    @Override public AcceptedSurvey find(String id) {
        synchronized (monitor) { return current.find(id); }
    }
    @Override public int size() {
        synchronized (monitor) { return current.size(); }
    }
    @Override public List<AcceptedSurvey> snapshot() {
        synchronized (monitor) { return current.snapshot(); }
    }

    public Result apply(List<Change> changes) {
        if (changes == null) throw new IllegalArgumentException("MISSING_CHANGES");
        // Copy caller-owned commands before acquiring the monitor; retain typed null rejection.
        List<Change> commands = new ArrayList<>(changes);
        synchronized (monitor) {
            return applyLocked(commands);
        }
    }

    // Only called while holding monitor: read, stage, validate and publish are one critical section.
    private Result applyLocked(List<Change> commands) {
        if (commands.isEmpty()) return new Applied(0, 0, current.size());

        SurveyRegistry staged = new SurveyRegistry();
        for (AcceptedSurvey existing : current.snapshot()) {
            if (!staged.register(existing)) throw new IllegalStateException("BROKEN_SNAPSHOT_ID");
        }

        Set<String> seen = new HashSet<>();
        int inserted = 0;
        int replaced = 0;
        for (int i = 0; i < commands.size(); i++) {
            Change command = commands.get(i);
            if (command == null) return new Rejected(i, null, Reason.NULL_CHANGE);
            AcceptedSurvey survey = command.survey();
            String id = survey.getId();
            if (!seen.add(id)) return new Rejected(i, id, Reason.REPEATED_BATCH_ID);
            switch (command.operation()) {
                case INSERT -> {
                    if (!staged.register(survey)) return new Rejected(i, id, Reason.ALREADY_REGISTERED);
                    inserted++;
                }
                case REPLACE -> {
                    if (!staged.update(survey)) return new Rejected(i, id, Reason.NOT_REGISTERED);
                    replaced++;
                }
            }
        }

        // Publish exactly once while holding the same monitor used by every reader/writer.
        current = staged;
        return new Applied(inserted, replaced, current.size());
    }
}
