package com.atsj.survey.service;

import java.util.List;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyExactInventory {
    private SurveyExactInventory() {}

    public static SurveyExactTotals summarize(List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule) {
        if (source == null) throw new IllegalArgumentException("MISSING_EXACT_SOURCE");
        if (rule == null) throw new IllegalArgumentException("MISSING_EXACT_RULE");
        List<AcceptedSurvey> snapshot = List.copyOf(source);
        return snapshot.stream()
                .filter(rule)
                .map(SurveyExactTotals::from)
                .reduce(SurveyExactTotals.empty(), SurveyExactTotals::plus);
    }
}
