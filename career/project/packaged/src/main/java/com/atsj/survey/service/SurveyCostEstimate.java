package com.atsj.survey.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Objects;

public record SurveyCostEstimate(BigDecimal imageCost, BigDecimal storageCost) {
    public SurveyCostEstimate {
        imageCost = exactComponent(imageCost).setScale(6, RoundingMode.UNNECESSARY);
        storageCost = exactComponent(storageCost).setScale(15, RoundingMode.UNNECESSARY);
    }

    private static BigDecimal exactComponent(BigDecimal value) {
        Objects.requireNonNull(value, "MISSING_COST_COMPONENT");
        if (value.signum() < 0) throw new IllegalArgumentException("NEGATIVE_COST_COMPONENT");
        return value;
    }

    public BigDecimal exactTotal() {
        return imageCost.add(storageCost);
    }

    public BigDecimal roundedUsd() {
        return exactTotal().setScale(2, RoundingMode.HALF_UP);
    }
}
