package com.atsj.survey.domain;

public class FullSurveyBatch {
    public static String status(SurveyRecord record) {
        if (record == null) return "MISSING_RECORD";
        if (record.id == null || record.id.isBlank()) return "INVALID_ID";
        return SurveyValidator.validate(record.count, record.bytes, record.latitude, record.longitude);
    }
    public static BatchResult summarize(SurveyRecord[] records) {
        if (records == null) throw new IllegalArgumentException("records must not be null");
        int accepted = 0, rejected = 0, firstInvalid = -1;
        for (int i = 0; i < records.length; i++) {
            if (status(records[i]).equals("VALID")) {
                accepted++;
            } else {
                rejected++;
                if (firstInvalid == -1) firstInvalid = i;
            }
        }
        return new BatchResult(accepted, rejected, firstInvalid);
    }
}
