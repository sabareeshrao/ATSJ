package com.atsj.survey.service;

import java.util.Collections;
import java.util.EnumMap;
import java.util.Map;
import java.util.Objects;
import com.atsj.survey.service.RemediationWorkItem.State;

public final class RemediationSessionSummary {
    private final String reviewId;
    private final int totalIssues;
    private final int selected;
    private final int omitted;
    private final Map<State, Integer> states;
    private final long acceptedDecisions;

    private RemediationSessionSummary(String reviewId, int totalIssues, int selected,
                                      int omitted, Map<State, Integer> states, long acceptedDecisions) {
        this.reviewId = reviewId;
        this.totalIssues = totalIssues;
        this.selected = selected;
        this.omitted = omitted;
        this.states = Collections.unmodifiableMap(new EnumMap<>(states));
        this.acceptedDecisions = acceptedDecisions;
    }

    public static RemediationSessionSummary from(RemediationSession session) {
        Objects.requireNonNull(session, "session");
        var states = new EnumMap<State, Integer>(State.class);
        for (State state : State.values()) states.put(state, 0);
        long decisions = 0;
        var items = session.items();
        for (var item : items) {
            states.merge(item.state(), 1, Integer::sum);
            decisions += item.history().size();
        }
        return new RemediationSessionSummary(session.reviewId(), session.totalIssues(),
                items.size(), session.omitted(), states, decisions);
    }

    public String reviewId() { return reviewId; }
    public int totalIssues() { return totalIssues; }
    public int selected() { return selected; }
    public int omitted() { return omitted; }
    public Map<State, Integer> states() { return states; }
    public long acceptedDecisions() { return acceptedDecisions; }
}
