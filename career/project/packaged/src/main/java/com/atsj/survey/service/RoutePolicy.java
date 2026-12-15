package com.atsj.survey.service;

import com.atsj.survey.domain.SourceCategory;

final class RoutePolicy {
    static String queue(SourceCategory source) {
        if (source == null) throw new IllegalArgumentException("INVALID_SOURCE");
        return switch (source) {
            case MANUAL -> "REVIEW";
            case IMPORT -> "BULK";
            case PARTNER -> "PARTNER_CHECK";
        };
    }
    static String priority(SourceCategory source, int imageCount) {
        if (imageCount <= 0) throw new IllegalArgumentException("INVALID_COUNT");
        if (source == null) throw new IllegalArgumentException("INVALID_SOURCE");
        return switch (source) {
            case MANUAL, PARTNER -> "NORMAL";
            case IMPORT -> {
                if (imageCount >= 100) yield "HIGH";
                yield "NORMAL";
            }
        };
    }
}
