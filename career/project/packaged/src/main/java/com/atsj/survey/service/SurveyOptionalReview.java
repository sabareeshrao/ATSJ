package com.atsj.survey.service;

import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyOptionalReview {
    private SurveyOptionalReview() {}

    private static void validateLookup(SurveyStore store, String id) {
        if (store == null) throw new IllegalArgumentException("MISSING_REVIEW_STORE");
        if (id == null || id.isBlank()) throw new IllegalArgumentException("INVALID_ID");
    }

    public static Optional<AcceptedSurvey> lookup(SurveyStore store, String id) {
        validateLookup(store, id);
        return Optional.ofNullable(store.find(id));
    }

    public static Optional<AcceptedSurvey> eligible(SurveyStore store, String id,
            Predicate<? super AcceptedSurvey> rule) {
        if (rule == null) throw new IllegalArgumentException("MISSING_REVIEW_RULE");
        return lookup(store, id).filter(rule);
    }

    public static Optional<AcceptedSurvey> choose(SurveyStore store, String preferredId,
            String fallbackId, Predicate<? super AcceptedSurvey> rule) {
        validateLookup(store, preferredId);
        validateLookup(store, fallbackId);
        if (rule == null) throw new IllegalArgumentException("MISSING_REVIEW_RULE");

        Optional<AcceptedSurvey> primary = eligible(store, preferredId, rule);
        if (preferredId.equals(fallbackId)) return primary;
        return primary.or(() -> eligible(store, fallbackId, rule));
    }

    public static AcceptedSurvey requireKnown(SurveyStore store, String id) {
        return lookup(store, id).orElseThrow(
                () -> new NoSuchElementException("SURVEY_NOT_FOUND: " + id));
    }
}
