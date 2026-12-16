package com.atsj.survey.service;

import java.util.Objects;
import java.util.Optional;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.service.SurveyReviewOutcome.Preferred;
import com.atsj.survey.service.SurveyReviewOutcome.Fallback;
import com.atsj.survey.service.SurveyReviewOutcome.NoEligible;

public final class SurveyOutcomeReview {
    private SurveyOutcomeReview() {}

    public static SurveyReviewOutcome choose(SurveyStore store, String preferredId,
            String fallbackId, Predicate<? super AcceptedSurvey> rule) {
        Optional<SurveyReviewValue> selected =
                SurveyRecordReview.choose(store, preferredId, fallbackId, rule);
        if (selected.isEmpty()) return new NoEligible(preferredId, fallbackId);
        SurveyReviewValue value = selected.orElseThrow();
        return value.id().equals(preferredId) ? new Preferred(value) : new Fallback(value);
    }

    public static String describe(SurveyReviewOutcome outcome) {
        return switch (Objects.requireNonNull(outcome, "MISSING_REVIEW_OUTCOME")) {
            case Preferred(SurveyReviewValue(var id, var images, var bytes)) ->
                    "PREFERRED id=" + id + " images=" + images + " bytes=" + bytes;
            case Fallback(SurveyReviewValue(var id, var images, var bytes)) ->
                    "FALLBACK id=" + id + " images=" + images + " bytes=" + bytes;
            case NoEligible(var preferredId, var fallbackId) ->
                    "NO_ELIGIBLE preferred=" + preferredId + " fallback=" + fallbackId;
        };
    }

    public static Optional<SurveyReviewValue> selected(SurveyReviewOutcome outcome) {
        return switch (Objects.requireNonNull(outcome, "MISSING_REVIEW_OUTCOME")) {
            case Preferred(var value) -> Optional.of(value);
            case Fallback(var value) -> Optional.of(value);
            case NoEligible ignored -> Optional.empty();
        };
    }
}
