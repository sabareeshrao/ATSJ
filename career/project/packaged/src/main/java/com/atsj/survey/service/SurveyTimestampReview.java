package com.atsj.survey.service;

import java.time.Clock;
import java.util.Objects;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyTimestampReview {
    private final Clock clock;

    public SurveyTimestampReview(Clock clock) {
        this.clock = Objects.requireNonNull(clock, "MISSING_REVIEW_CLOCK");
    }

    public TimestampedReview choose(SurveyStore store, String preferredId,
            String fallbackId, Predicate<? super AcceptedSurvey> rule) {
        SurveyReviewOutcome outcome = SurveyOutcomeReview.choose(store, preferredId, fallbackId, rule);
        return new TimestampedReview(outcome, clock.instant());
    }
}
