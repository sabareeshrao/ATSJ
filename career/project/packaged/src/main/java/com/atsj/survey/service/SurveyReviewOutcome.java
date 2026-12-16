package com.atsj.survey.service;

import java.util.Objects;

public sealed interface SurveyReviewOutcome permits SurveyReviewOutcome.Preferred,
        SurveyReviewOutcome.Fallback, SurveyReviewOutcome.NoEligible {

    record Preferred(SurveyReviewValue value) implements SurveyReviewOutcome {
        public Preferred {
            Objects.requireNonNull(value, "MISSING_REVIEW_VALUE");
        }
    }

    record Fallback(SurveyReviewValue value) implements SurveyReviewOutcome {
        public Fallback {
            Objects.requireNonNull(value, "MISSING_REVIEW_VALUE");
        }
    }

    record NoEligible(String preferredId, String fallbackId) implements SurveyReviewOutcome {
        public NoEligible {
            requireId(preferredId);
            requireId(fallbackId);
        }
    }

    private static void requireId(String id) {
        if (id == null || id.isBlank()) throw new IllegalArgumentException("INVALID_ID");
    }
}
