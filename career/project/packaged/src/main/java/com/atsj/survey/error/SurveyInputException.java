package com.atsj.survey.error;

public final class SurveyInputException extends Exception {
    @java.io.Serial
    private static final long serialVersionUID = 1L;
    private final String code;

    public SurveyInputException(String code) {
        super(code);
        this.code = code;
    }

    public SurveyInputException(String code, Throwable cause) {
        super(code, cause);
        this.code = code;
    }

    public String getCode() {
        return code;
    }
}
