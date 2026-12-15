package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;

public interface SurveyStore extends SurveySnapshotSource {
    // Insert-only: false for an existing exact ID. Null: IllegalArgumentException("MISSING_ACCEPTED_SURVEY").
    boolean register(AcceptedSurvey survey);

    // Replace an existing exact ID only; false if absent. Null: IllegalArgumentException("MISSING_ACCEPTED_SURVEY").
    boolean update(AcceptedSurvey replacement);

    // Exact case-sensitive ID; null if missing. Null/blank key: IllegalArgumentException("INVALID_ID").
    AcceptedSurvey find(String id);

    // Number of distinct registered IDs.
    int size();
}
