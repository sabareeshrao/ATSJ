package com.atsj.survey.service;

import java.util.List;
import java.util.OptionalDouble;
import java.util.OptionalInt;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyNumericReview {
    private SurveyNumericReview() {}

    private static List<AcceptedSurvey> matchingSnapshot(
            List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule) {
        if (source == null) throw new IllegalArgumentException("MISSING_NUMERIC_SOURCE");
        if (rule == null) throw new IllegalArgumentException("MISSING_NUMERIC_RULE");
        return List.copyOf(source).stream().filter(rule).toList();
    }

    public static SurveyNumericSummary summarize(
            List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule) {
        List<AcceptedSurvey> matches = matchingSnapshot(source, rule);
        long surveys = matches.stream().count();
        long images = matches.stream().mapToLong(AcceptedSurvey::getCount)
                .reduce(0L, Math::addExact);
        long bytes = matches.stream().mapToLong(AcceptedSurvey::getBytes)
                .reduce(0L, Math::addExact);

        OptionalInt min = matches.stream().mapToInt(AcceptedSurvey::getCount).min();
        OptionalInt max = matches.stream().mapToInt(AcceptedSurvey::getCount).max();
        OptionalDouble average = matches.stream().mapToInt(AcceptedSurvey::getCount).average();
        OptionalDouble mean = matches.stream().mapToDouble(AcceptedSurvey::averageBytes).average();
        OptionalDouble weighted = images == 0L ? OptionalDouble.empty()
                : OptionalDouble.of((double) bytes / images);
        return new SurveyNumericSummary(surveys, images, bytes, min, max, average, mean, weighted);
    }
}
