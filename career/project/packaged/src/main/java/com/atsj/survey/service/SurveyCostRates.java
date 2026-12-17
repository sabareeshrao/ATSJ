package com.atsj.survey.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Objects;

public record SurveyCostRates(BigDecimal perImage, BigDecimal perDecimalGb) {
    public static final int RATE_SCALE = 6;
    private static final BigDecimal MAX_RATE = new BigDecimal("999999999.999999");

    public SurveyCostRates {
        perImage = normalize(perImage);
        perDecimalGb = normalize(perDecimalGb);
    }

    private static BigDecimal normalize(BigDecimal rate) {
        Objects.requireNonNull(rate, "MISSING_COST_RATE");
        if (rate.signum() < 0 || rate.compareTo(MAX_RATE) > 0) {
            throw new IllegalArgumentException("COST_RATE_OUT_OF_RANGE");
        }
        try {
            return rate.setScale(RATE_SCALE, RoundingMode.UNNECESSARY);
        } catch (ArithmeticException e) {
            throw new IllegalArgumentException("COST_RATE_PRECISION", e);
        }
    }
}
