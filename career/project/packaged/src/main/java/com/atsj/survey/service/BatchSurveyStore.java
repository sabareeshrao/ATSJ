package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;

/** Local single-owner adapter; not a concurrent store or a database transaction. */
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

    // The mutable delegate is private, never shared with callers.
    private SurveyRegistry current = new SurveyRegistry();

    @Override public boolean register(AcceptedSurvey survey) { return current.register(survey); }
    @Override public boolean update(AcceptedSurvey replacement) { return current.update(replacement); }
    @Override public AcceptedSurvey find(String id) { return current.find(id); }
    @Override public int size() { return current.size(); }
    @Override public List<AcceptedSurvey> snapshot() { return current.snapshot(); }

    public Result apply(List<Change> changes) {
        if (changes == null) throw new IllegalArgumentException("MISSING_CHANGES");
        // A private list allows a null element to become a typed rejection.
        List<Change> commands = new ArrayList<>(changes);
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

        // Publish only after every command succeeded against the staged delegate.
        current = staged;
        return new Applied(inserted, replaced, current.size());
    }
}
