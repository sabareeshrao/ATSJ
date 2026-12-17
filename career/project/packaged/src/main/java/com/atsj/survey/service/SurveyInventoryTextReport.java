package com.atsj.survey.service;

import java.util.List;
import java.util.Locale;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyInventoryTextReport {
    private SurveyInventoryTextReport() {}

    public static String render(List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule) {
        if (source == null) throw new IllegalArgumentException("MISSING_TEXT_SOURCE");
        if (rule == null) throw new IllegalArgumentException("MISSING_TEXT_RULE");
        List<AcceptedSurvey> snapshot = List.copyOf(source);
        StringBuilder report = new StringBuilder("INVENTORY REPORT\n");
        SurveyExactTotals totals = SurveyExactTotals.empty();
        for (AcceptedSurvey survey : snapshot) {
            if (!rule.test(survey)) continue;
            report.append("row id=\"");
            appendQuotedId(report, survey.getId());
            report.append("\" images=").append(survey.getCount())
                    .append(" bytes=").append(survey.getBytes()).append('\n');
            totals = totals.plus(SurveyExactTotals.from(survey));
        }
        return report.append("TOTAL surveys=").append(totals.surveys())
                .append(" images=").append(totals.images())
                .append(" bytes=").append(totals.bytes()).append('\n').toString();
    }

    private static void appendQuotedId(StringBuilder out, String id) {
        id.codePoints().forEach(cp -> {
            switch (cp) {
                case '\\' -> out.append("\\\\");
                case '"' -> out.append("\\\"");
                case '\r' -> out.append("\\r");
                case '\n' -> out.append("\\n");
                case '\t' -> out.append("\\t");
                default -> {
                    int type = Character.getType(cp);
                    if (Character.isISOControl(cp) || type == Character.FORMAT
                            || type == Character.LINE_SEPARATOR || type == Character.PARAGRAPH_SEPARATOR
                            || type == Character.SURROGATE) {
                        out.append("\\u{").append(Integer.toHexString(cp).toUpperCase(Locale.ROOT)).append('}');
                    } else {
                        out.appendCodePoint(cp);
                    }
                }
            }
        });
    }
}
