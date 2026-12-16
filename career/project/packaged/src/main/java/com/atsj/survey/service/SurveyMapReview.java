package com.atsj.survey.service;

import java.util.Collections;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyMapReview {
    private SurveyMapReview() {}

    private static List<AcceptedSurvey> snapshot(List<AcceptedSurvey> source) {
        if (source == null) throw new IllegalArgumentException("MISSING_MAP_SOURCE");
        return List.copyOf(source);
    }

    public static Map<String, AcceptedSurvey> byId(List<AcceptedSurvey> source) {
        Map<String, AcceptedSurvey> index = snapshot(source).stream()
                .collect(Collectors.toMap(AcceptedSurvey::getId, Function.identity(),
                        (first, next) -> {
                            throw new IllegalArgumentException("DUPLICATE_MAP_ID: " + first.getId());
                        }, LinkedHashMap::new));
        return Collections.unmodifiableMap(index);
    }

    private static AcceptedSurvey mostImages(AcceptedSurvey first, AcceptedSurvey next) {
        return next.getCount() > first.getCount() ? next : first;
    }

    public static Map<SurveyImageBand, AcceptedSurvey> representativeByBand(List<AcceptedSurvey> source) {
        Map<SurveyImageBand, AcceptedSurvey> representatives = snapshot(source).stream()
                .collect(Collectors.toMap(SurveyImageBand::classify, Function.identity(),
                        SurveyMapReview::mostImages, () -> new EnumMap<>(SurveyImageBand.class)));
        return Collections.unmodifiableMap(representatives);
    }

    public static Map<SurveyImageBand, List<String>> idsByBand(List<AcceptedSurvey> source) {
        Map<SurveyImageBand, List<String>> ids = snapshot(source).stream()
                .collect(Collectors.groupingBy(SurveyImageBand::classify,
                        () -> new EnumMap<>(SurveyImageBand.class),
                        Collectors.mapping(AcceptedSurvey::getId,
                                Collectors.collectingAndThen(Collectors.toList(), List::copyOf))));
        return Collections.unmodifiableMap(ids);
    }
}
