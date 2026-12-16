package com.atsj.survey.service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.function.Predicate;
import java.util.stream.Stream;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyStreamReview {
    private SurveyStreamReview() {}

    private static Stream<AcceptedSurvey> matchingPipeline(
            List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule) {
        if (source == null) throw new IllegalArgumentException("MISSING_STREAM_SOURCE");
        if (rule == null) throw new IllegalArgumentException("MISSING_STREAM_RULE");
        List<AcceptedSurvey> snapshot = List.copyOf(source);
        return snapshot.stream().filter(rule);
    }

    private static Stream<AcceptedSurvey> rankedPipeline(
            List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule,
            Comparator<? super AcceptedSurvey> order) {
        if (order == null) throw new IllegalArgumentException("MISSING_STREAM_ORDER");
        return matchingPipeline(source, rule).sorted(order);
    }

    public static List<AcceptedSurvey> rankedMatches(
            List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule,
            Comparator<? super AcceptedSurvey> order) {
        return rankedPipeline(source, rule, order).toList();
    }

    public static List<String> topIds(
            List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule,
            Comparator<? super AcceptedSurvey> order, int limit) {
        if (limit < 0) throw new IllegalArgumentException("NEGATIVE_STREAM_LIMIT");
        return rankedPipeline(source, rule, order)
                .limit(limit)
                .map(AcceptedSurvey::getId)
                .toList();
    }

    public static Optional<String> firstMatchingId(
            List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule) {
        return matchingPipeline(source, rule)
                .map(AcceptedSurvey::getId)
                .findFirst();
    }
}
