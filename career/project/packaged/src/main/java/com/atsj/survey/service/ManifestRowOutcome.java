package com.atsj.survey.service;

public final class ManifestRowOutcome {
    private final long lineNumber;
    private final String code;

    ManifestRowOutcome(long lineNumber, String code) {
        this.lineNumber = lineNumber;
        this.code = code;
    }

    public long getLineNumber() { return lineNumber; }
    public String getCode() { return code; }
    public boolean isAccepted() { return "ACCEPTED".equals(code); }
}
