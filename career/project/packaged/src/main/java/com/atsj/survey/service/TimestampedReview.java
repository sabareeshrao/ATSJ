package com.atsj.survey.service;

import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Objects;

public record TimestampedReview(SurveyReviewOutcome outcome, Instant reviewedAt) {
    public TimestampedReview {
        Objects.requireNonNull(outcome, "MISSING_REVIEW_OUTCOME");
        Objects.requireNonNull(reviewedAt, "MISSING_REVIEW_TIMESTAMP");
    }

    public String utcTimestamp() {
        return DateTimeFormatter.ISO_INSTANT.format(reviewedAt);
    }

    public ZonedDateTime atZone(ZoneId zone) {
        return reviewedAt.atZone(Objects.requireNonNull(zone, "MISSING_REVIEW_ZONE"));
    }
}
