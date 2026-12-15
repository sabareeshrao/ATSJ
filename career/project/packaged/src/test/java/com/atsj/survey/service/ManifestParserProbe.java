package com.atsj.survey.service;

import com.atsj.survey.error.SurveyInputException;

public final class ManifestParserProbe {
    public static void main(String[] args) throws SurveyInputException {
        String trailingEmpty = "SUR-TRAIL\t1\t10\t0\t";
        try {
            ManifestRowParser.parse(trailingEmpty);
            throw new AssertionError("Blank longitude must be rejected");
        } catch (SurveyInputException e) {
            System.out.println("Trailing empty longitude code: " + e.getCode());
            if (!"INVALID_NUMERIC_FIELD".equals(e.getCode())) {
                throw new AssertionError("Expected preserved fifth field; got " + e.getCode(), e);
            }
            System.out.println("Numeric cause preserved: " + (e.getCause() instanceof NumberFormatException));
        }
    }
}
