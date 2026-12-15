package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.FullSurveyBatch;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.error.SurveyInputException;

final class ManifestRowParser {
    static AcceptedSurvey parse(String row) throws SurveyInputException {
        String[] fields = row.split("\t", -1);
        if (fields.length != 5) throw new SurveyInputException("INVALID_COLUMN_COUNT");

        SurveyRecord raw;
        try {
            raw = new SurveyRecord(fields[0], Integer.parseInt(fields[1].strip()),
                    Long.parseLong(fields[2].strip()), Double.parseDouble(fields[3].strip()),
                    Double.parseDouble(fields[4].strip()));
        } catch (NumberFormatException cause) {
            throw new SurveyInputException("INVALID_NUMERIC_FIELD", cause);
        }

        String status = FullSurveyBatch.status(raw);
        if (!"VALID".equals(status)) throw new SurveyInputException(status);
        return AcceptedSurvey.from(raw);
    }
}
