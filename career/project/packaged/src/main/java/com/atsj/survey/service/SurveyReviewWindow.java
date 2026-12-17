package com.atsj.survey.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public final class SurveyReviewWindow {
    private SurveyReviewWindow() {}

    public static List<TimestampedReview> within(List<TimestampedReview> reviews, ReviewTimeWindow window) {
        Objects.requireNonNull(reviews, "MISSING_REVIEW_LIST");
        Objects.requireNonNull(window, "MISSING_REVIEW_WINDOW");
        List<TimestampedReview> matches = new ArrayList<>();
        for (TimestampedReview review : reviews) {
            Objects.requireNonNull(review, "MISSING_REVIEW_ENTRY");
            if (window.contains(review.reviewedAt())) matches.add(review);
        }
        return List.copyOf(matches);
    }
}
