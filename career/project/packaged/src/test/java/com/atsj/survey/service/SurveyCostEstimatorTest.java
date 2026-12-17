package com.atsj.survey.service;

import java.math.BigDecimal;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public final class SurveyCostEstimatorTest {
    private static int checks;
    private static BigDecimal dec(String text) { return new BigDecimal(text); }
    private static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
        checks++;
        System.out.println("PASS " + message);
    }
    private static void rejects(Class<? extends RuntimeException> type, String message, Runnable action) {
        try { action.run(); }
        catch (RuntimeException e) {
            check(type.isInstance(e) && message.equals(e.getMessage()), message);
            return;
        }
        throw new AssertionError("Expected " + message);
    }
    private static SurveyCostRates rates(String image, String gb) {
        return new SurveyCostRates(dec(image), dec(gb));
    }
    private static SurveyReviewValue value(String id, int images, long bytes) {
        return new SurveyReviewValue(id, images, bytes);
    }
    private static boolean same(BigDecimal n, String expected) {
        return n.compareTo(dec(expected)) == 0;
    }

    private static void ratesContract() {
        SurveyCostRates a = rates("0.1", "2.0"), b = rates("0.100000", "2.000000");
        check(a.equals(b), "Normalized rate equality");
        check(a.hashCode() == b.hashCode(), "Normalized rate hash parity");
        check(a.perImage().scale() == 6 && a.perDecimalGb().scale() == 6, "Canonical six-place scale");
        check(rates("0", "0.0000000").perImage().equals(dec("0.000000")), "Zero rates allowed");
        check(rates("999999999.999999", "1").perImage().precision() == 15, "Maximum rate precision");
        check(rates("0.1234560", "1").perImage().equals(dec("0.123456")), "Exact trailing-zero normalization");
        rejects(IllegalArgumentException.class, "COST_RATE_OUT_OF_RANGE", () -> rates("-0.01", "0"));
        rejects(IllegalArgumentException.class, "COST_RATE_OUT_OF_RANGE", () -> rates("0", "1000000000"));
        rejects(IllegalArgumentException.class, "COST_RATE_PRECISION", () -> rates("0.0000001", "0"));
        rejects(IllegalArgumentException.class, "COST_RATE_PRECISION", () -> rates("0", "0.3333333"));
        rejects(NullPointerException.class, "MISSING_COST_RATE", () -> new SurveyCostRates(null, dec("0")));
        rejects(NullPointerException.class, "MISSING_COST_RATE", () -> new SurveyCostRates(dec("0"), null));
    }

    private static void exactArithmetic() {
        SurveyCostEstimate e = SurveyCostEstimator.estimate(List.of(value("A", 3, 1_000_000_001L)), rates("0.015", "0.125"));
        check(e.imageCost().equals(dec("0.045000")), "Image multiplication exact");
        check(e.storageCost().equals(dec("0.125000000125000")), "Decimal GB conversion preserves one byte");
        check(same(e.exactTotal(), "0.170000000125"), "No intermediate rounding");
        check(e.roundedUsd().equals(dec("0.17")), "Round combined total to cents");
        SurveyCostEstimate half = SurveyCostEstimator.estimate(List.of(value("A", 1, 0), value("B", 1, 0)), rates("0.005", "0"));
        check(same(half.exactTotal(), "0.010"), "Two half-cent lines exact");
        check(half.roundedUsd().equals(dec("0.01")), "Premature rounding regression");
        check(SurveyCostEstimator.estimate(List.of(value("A", 1, 0)), rates("0.005", "0")).roundedUsd().equals(dec("0.01")), "HALF_UP exact midpoint");
        check(SurveyCostEstimator.estimate(List.of(value("A", 1, 0)), rates("0.004999", "0")).roundedUsd().equals(dec("0.00")), "Below midpoint rounds down");
        check(SurveyCostEstimator.estimate(List.of(value("A", 1, 0)), rates("0.005001", "0")).roundedUsd().equals(dec("0.01")), "Above midpoint rounds up");
        check(SurveyCostEstimator.estimate(List.of(value("A", 1, 0)), rates("0.1", "0")).exactTotal().scale() == 15, "Canonical exact total scale");
    }

    private static void batchAndValidation() {
        SurveyReviewValue v = value("X", Integer.MAX_VALUE, Long.MAX_VALUE);
        SurveyCostEstimate huge = SurveyCostEstimator.estimate(List.of(v, v), rates("1", "1"));
        check(same(huge.imageCost(), "4294967294"), "Aggregate image counts exceed int safely");
        check(same(huge.storageCost(), "18446744073.709551614"), "Aggregate bytes exceed long safely");
        check(same(huge.exactTotal(), "22741711367.709551614"), "Large totals remain exact");
        List<SurveyReviewValue> mutable = new ArrayList<>(List.of(value("A", 1, 0), value("A", 1, 0)));
        SurveyCostEstimate result = SurveyCostEstimator.estimate(mutable, rates("0.2", "0"));
        check(mutable.size() == 2, "Input list unchanged");
        check(same(result.exactTotal(), "0.4"), "Duplicate occurrences retained");
        mutable.clear();
        check(same(result.exactTotal(), "0.4"), "Result independent of later list mutation");
        SurveyCostEstimate empty = SurveyCostEstimator.estimate(mutable, rates("0.2", "0.1"));
        check(empty.roundedUsd().equals(dec("0.00")), "Empty estimate is zero with cents scale");
        check(same(empty.exactTotal(), "0"), "Empty exact total is zero");
        check(SurveyCostEstimator.estimate(List.of(v), rates("0", "0")).roundedUsd().equals(dec("0.00")), "Zero rates produce zero cost");
        rejects(NullPointerException.class, "MISSING_COST_SURVEYS", () -> SurveyCostEstimator.estimate(null, rates("0", "0")));
        rejects(NullPointerException.class, "MISSING_COST_RATES", () -> SurveyCostEstimator.estimate(List.of(), null));
        rejects(NullPointerException.class, "MISSING_COST_SURVEY", () -> SurveyCostEstimator.estimate(Arrays.asList(v, null), rates("0", "0")));
        rejects(IllegalArgumentException.class, "NEGATIVE_COST_COMPONENT", () -> new SurveyCostEstimate(dec("-1"), dec("0")));
        rejects(NullPointerException.class, "MISSING_COST_COMPONENT", () -> new SurveyCostEstimate(dec("0"), null));
        check(new SurveyCostEstimate(dec("1.0"), dec("0.0")).equals(new SurveyCostEstimate(dec("1.00"), dec("0"))), "Cost value canonical equality");
    }

    private static void manifestIntegration() throws Exception {
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        var original = registry.snapshot();
        var values = original.stream().map(SurveyReviewValue::from).toList();
        SurveyCostEstimate actual = SurveyCostEstimator.estimate(values, rates("0.015", "0.125"));
        check(values.size() == 4, "Only four accepted manifest records priced");
        check(same(actual.imageCost(), "0.555"), "37 accepted images priced exactly");
        check(same(actual.storageCost(), "0.00000004625"), "370 accepted bytes priced exactly");
        check(same(actual.exactTotal(), "0.55500004625"), "Manifest combined estimate exact");
        check(actual.roundedUsd().equals(dec("0.56")), "Manifest estimate rounded once");
        check(original.equals(registry.snapshot()), "Manifest registry unchanged");
    }

    public static void main(String[] args) throws Exception {
        ratesContract();
        exactArithmetic();
        batchAndValidation();
        manifestIntegration();
        System.out.println(checks + " checks passed");
    }
}
