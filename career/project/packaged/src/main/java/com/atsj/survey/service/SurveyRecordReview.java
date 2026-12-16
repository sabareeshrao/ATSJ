package com.atsj.survey.service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyRecordReview {
    private SurveyRecordReview() {}

    public static Optional<SurveyReviewValue> choose(SurveyStore store, String preferredId,
            String fallbackId, Predicate<? super AcceptedSurvey> rule) {
        return SurveyOptionalReview.choose(store, preferredId, fallbackId, rule)
                .map(SurveyReviewValue::from);
    }

    public static SurveyReviewReport ranked(List<AcceptedSurvey> source,
            Predicate<? super AcceptedSurvey> rule, Comparator<? super AcceptedSurvey> order) {
        List<SurveyReviewValue> values = SurveyStreamReview.rankedMatches(source, rule, order)
                .stream().map(SurveyReviewValue::from).toList();
        return new SurveyReviewReport(values);
    }
}
