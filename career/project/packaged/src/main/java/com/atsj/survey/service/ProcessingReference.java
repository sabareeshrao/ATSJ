package com.atsj.survey.service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.Locale;
import java.util.Objects;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public record ProcessingReference(LocalDate date, int sequence) {
    private static final Pattern SHAPE = Pattern.compile("PR-(?<date>[0-9]{8})-(?<sequence>[0-9]{6})");
    private static final DateTimeFormatter DATE = DateTimeFormatter.BASIC_ISO_DATE;

    public ProcessingReference {
        Objects.requireNonNull(date, "MISSING_REFERENCE_DATE");
        if (date.getYear() < 1 || date.getYear() > 9999) {
            throw new IllegalArgumentException("REFERENCE_YEAR_OUT_OF_RANGE");
        }
        if (sequence < 1 || sequence > 999999) {
            throw new IllegalArgumentException("REFERENCE_SEQUENCE_OUT_OF_RANGE");
        }
    }

    public String canonical() {
        return "PR-" + date.format(DATE) + "-" + String.format(Locale.ROOT, "%06d", sequence);
    }

    public static ProcessingReference parse(String text) {
        if (text == null) throw new IllegalArgumentException("MISSING_PROCESSING_REFERENCE");
        Matcher matcher = SHAPE.matcher(text);
        if (!matcher.matches()) throw new IllegalArgumentException("INVALID_REFERENCE_SHAPE");
        LocalDate date;
        try {
            date = LocalDate.parse(matcher.group("date"), DATE);
        } catch (DateTimeParseException e) {
            throw new IllegalArgumentException("INVALID_REFERENCE_DATE", e);
        }
        int sequence = Integer.parseInt(matcher.group("sequence"));
        return new ProcessingReference(date, sequence);
    }
}
