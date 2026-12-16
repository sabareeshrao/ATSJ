package com.atsj.survey.service;

import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyFilters {
    private SurveyFilters() {}

    public static Predicate<AcceptedSurvey> minImages(int minimum) {
        if (minimum < 0) throw new IllegalArgumentException("NEGATIVE_IMAGE_MINIMUM");
        return survey -> survey.getCount() >= minimum;
    }

    public static Predicate<AcceptedSurvey> minBytes(long minimum) {
        if (minimum < 0) throw new IllegalArgumentException("NEGATIVE_BYTE_MINIMUM");
        return survey -> survey.getBytes() >= minimum;
    }

    public static Predicate<AcceptedSurvey> idStartsWith(String prefix) {
        if (prefix == null || prefix.isEmpty()) throw new IllegalArgumentException("EMPTY_ID_PREFIX");
        return survey -> {
            String id = survey.getId();
            return id.startsWith(prefix);
        };
    }
}
