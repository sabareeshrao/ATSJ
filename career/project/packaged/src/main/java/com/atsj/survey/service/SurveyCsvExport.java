package com.atsj.survey.service;

import java.util.List;
import java.util.StringJoiner;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyCsvExport {
    private SurveyCsvExport() {}

    static String quotedId(String id) {
        id.codePoints().forEach(cp -> {
            if (Character.getType(cp) == Character.SURROGATE
                    || (Character.isISOControl(cp) && cp != '\t' && cp != '\r' && cp != '\n')) {
                throw new IllegalArgumentException("CSV_UNSUPPORTED_ID_CODE_POINT");
            }
        });
        return "\"" + id.replace("\"", "\"\"") + "\"";
    }

    public static String render(List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule) {
        if (source == null) throw new IllegalArgumentException("MISSING_CSV_SOURCE");
        if (rule == null) throw new IllegalArgumentException("MISSING_CSV_RULE");
        List<AcceptedSurvey> snapshot = List.copyOf(source);
        StringJoiner records = new StringJoiner("\r\n", "", "\r\n");
        records.add("id,images,bytes");
        for (AcceptedSurvey survey : snapshot) {
            if (!rule.test(survey)) continue;
            StringJoiner row = new StringJoiner(",");
            row.add(quotedId(survey.getId()))
                    .add(Integer.toString(survey.getCount()))
                    .add(Long.toString(survey.getBytes()));
            records.add(row.toString());
        }
        return records.toString();
    }
}
