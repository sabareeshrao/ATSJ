package com.atsj.survey.domain;

public enum SourceCategory {
    MANUAL("Manual entry"),
    IMPORT("File import"),
    PARTNER("Partner feed");

    private final String label;

    SourceCategory(String label) {
        this.label = label;
    }
    public String getLabel() { return label; }

    public static SourceCategory fromExternal(String text) {
        if (text == null || text.isBlank()) throw new IllegalArgumentException("INVALID_SOURCE");
        try {
            return SourceCategory.valueOf(text);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("UNKNOWN_SOURCE", e);
        }
    }
}
