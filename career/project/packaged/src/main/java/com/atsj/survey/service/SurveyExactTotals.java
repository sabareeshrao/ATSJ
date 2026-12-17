package com.atsj.survey.service;

import java.math.BigInteger;
import java.util.Objects;
import com.atsj.survey.domain.AcceptedSurvey;

public record SurveyExactTotals(BigInteger surveys, BigInteger images, BigInteger bytes) {
    private static final BigInteger MAX_IMAGES_PER_SURVEY = BigInteger.valueOf(Integer.MAX_VALUE);
    private static final BigInteger MAX_BYTES_PER_SURVEY = BigInteger.valueOf(Long.MAX_VALUE);
    private static final SurveyExactTotals EMPTY =
            new SurveyExactTotals(BigInteger.ZERO, BigInteger.ZERO, BigInteger.ZERO);

    public SurveyExactTotals {
        Objects.requireNonNull(surveys, "MISSING_EXACT_SURVEYS");
        Objects.requireNonNull(images, "MISSING_EXACT_IMAGES");
        Objects.requireNonNull(bytes, "MISSING_EXACT_BYTES");
        if (surveys.signum() < 0 || images.signum() < 0 || bytes.signum() < 0) {
            throw new IllegalArgumentException("NEGATIVE_EXACT_TOTAL");
        }
        if (images.compareTo(surveys) < 0 || images.compareTo(surveys.multiply(MAX_IMAGES_PER_SURVEY)) > 0
                || bytes.compareTo(surveys.multiply(MAX_BYTES_PER_SURVEY)) > 0) {
            throw new IllegalArgumentException("INCONSISTENT_EXACT_TOTAL");
        }
    }

    public static SurveyExactTotals empty() {
        return EMPTY;
    }

    public static SurveyExactTotals from(AcceptedSurvey survey) {
        Objects.requireNonNull(survey, "MISSING_EXACT_SURVEY");
        return new SurveyExactTotals(BigInteger.ONE, BigInteger.valueOf(survey.getCount()),
                BigInteger.valueOf(survey.getBytes()));
    }

    public SurveyExactTotals plus(SurveyExactTotals other) {
        Objects.requireNonNull(other, "MISSING_EXACT_TOTAL");
        return new SurveyExactTotals(surveys.add(other.surveys), images.add(other.images), bytes.add(other.bytes));
    }

    public long bytesAsLongExact() {
        return bytes.longValueExact();
    }
}
