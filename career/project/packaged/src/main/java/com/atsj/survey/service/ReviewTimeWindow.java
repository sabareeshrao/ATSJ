package com.atsj.survey.service;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Objects;

public record ReviewTimeWindow(Instant start, Instant end) {
    public ReviewTimeWindow {
        Objects.requireNonNull(start, "MISSING_WINDOW_START");
        Objects.requireNonNull(end, "MISSING_WINDOW_END");
        if (end.isBefore(start)) throw new IllegalArgumentException("REVERSED_REVIEW_WINDOW");
    }

    public boolean contains(Instant point) {
        Objects.requireNonNull(point, "MISSING_REVIEW_TIMESTAMP");
        return !point.isBefore(start) && point.isBefore(end);
    }

    public Duration elapsed() {
        return Duration.between(start, end);
    }

    public static ReviewTimeWindow endingAt(Instant end, Duration lookback) {
        Objects.requireNonNull(end, "MISSING_WINDOW_END");
        Objects.requireNonNull(lookback, "MISSING_LOOKBACK");
        if (lookback.isNegative()) throw new IllegalArgumentException("NEGATIVE_LOOKBACK");
        return new ReviewTimeWindow(end.minus(lookback), end);
    }

    public static ReviewTimeWindow forLocalDate(LocalDate date, ZoneId zone) {
        Objects.requireNonNull(date, "MISSING_REPORT_DATE");
        Objects.requireNonNull(zone, "MISSING_REVIEW_ZONE");
        return new ReviewTimeWindow(date.atStartOfDay(zone).toInstant(),
                date.plusDays(1).atStartOfDay(zone).toInstant());
    }
}
