package com.atsj.survey.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Objects;

public final class SurveyCostEstimator {
    private SurveyCostEstimator() {}

    public static SurveyCostEstimate estimate(List<SurveyReviewValue> surveys, SurveyCostRates rates) {
        Objects.requireNonNull(surveys, "MISSING_COST_SURVEYS");
        Objects.requireNonNull(rates, "MISSING_COST_RATES");
        BigDecimal images = BigDecimal.ZERO;
        BigDecimal storage = BigDecimal.ZERO;
        for (SurveyReviewValue value : surveys) {
            Objects.requireNonNull(value, "MISSING_COST_SURVEY");
            images = images.add(rates.perImage().multiply(BigDecimal.valueOf(value.images())));
            BigDecimal decimalGb = BigDecimal.valueOf(value.bytes()).movePointLeft(9);
            storage = storage.add(rates.perDecimalGb().multiply(decimalGb));
        }
        return new SurveyCostEstimate(images, storage);
    }
}
