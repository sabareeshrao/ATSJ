package com.atsj.survey.service;

import java.util.Collections;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Predicate;
import java.util.stream.Collector;
import java.util.stream.Collectors;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyGroupedReview {
    private SurveyGroupedReview() {}

    private static List<AcceptedSurvey> snapshot(
            List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule) {
        if (source == null) throw new IllegalArgumentException("MISSING_GROUP_SOURCE");
        if (rule == null) throw new IllegalArgumentException("MISSING_GROUP_RULE");
        return List.copyOf(source);
    }

    private static Collector<AcceptedSurvey, ?, SurveyNumericSummary> numericSummary() {
        return Collectors.collectingAndThen(Collectors.toList(),
                group -> SurveyNumericReview.summarize(group, s -> true));
    }

    public static Map<SurveyImageBand, SurveyNumericSummary> byBand(
            List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule) {
        Map<SurveyImageBand, SurveyNumericSummary> result = snapshot(source, rule).stream()
                .filter(rule)
                .collect(Collectors.groupingBy(SurveyImageBand::classify,
                        () -> new EnumMap<>(SurveyImageBand.class), numericSummary()));
        return Collections.unmodifiableMap(result);
    }

    public static Map<Boolean, SurveyNumericSummary> partition(
            List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule) {
        Map<Boolean, SurveyNumericSummary> parts = snapshot(source, rule).stream()
                .collect(Collectors.partitioningBy(rule, numericSummary()));
        Map<Boolean, SurveyNumericSummary> ordered = new LinkedHashMap<>();
        ordered.put(false, parts.get(false));
        ordered.put(true, parts.get(true));
        return Collections.unmodifiableMap(ordered);
    }
}
