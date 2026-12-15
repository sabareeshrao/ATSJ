package com.atsj.survey.service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyRegistry implements SurveyStore {
    private final Map<String, AcceptedSurvey> byId = new LinkedHashMap<>();
    @Override
    public boolean register(AcceptedSurvey survey) {
        if (survey == null) throw new IllegalArgumentException("MISSING_ACCEPTED_SURVEY");
        return byId.putIfAbsent(survey.getId(), survey) == null;
    }
    @Override
    public AcceptedSurvey find(String id) {
        if (id == null || id.isBlank()) throw new IllegalArgumentException("INVALID_ID");
        return byId.get(id);
    }
    @Override
    public int size() {
        return byId.size();
    }
    @Override
    public List<AcceptedSurvey> snapshot() {
        return List.copyOf(byId.values());
    }
    @Override
    public boolean update(AcceptedSurvey replacement) {
        if (replacement == null) throw new IllegalArgumentException("MISSING_ACCEPTED_SURVEY");
        return byId.replace(replacement.getId(), replacement) != null;
    }
}
