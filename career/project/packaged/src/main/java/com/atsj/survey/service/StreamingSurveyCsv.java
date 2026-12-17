package com.atsj.survey.service;

import java.io.IOException;
import java.io.Writer;
import java.util.List;
import java.util.Objects;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;

public final class StreamingSurveyCsv {
    private StreamingSurveyCsv() {}

    public static void write(List<AcceptedSurvey> source, Predicate<? super AcceptedSurvey> rule,
                             Writer destination) throws IOException {
        if (source == null) throw new IllegalArgumentException("MISSING_CSV_SOURCE");
        if (rule == null) throw new IllegalArgumentException("MISSING_CSV_RULE");
        Objects.requireNonNull(destination, "destination");
        List<AcceptedSurvey> snapshot = List.copyOf(source);
        destination.write("id,images,bytes\r\n");
        for (AcceptedSurvey survey : snapshot) {
            if (!rule.test(survey)) continue;
            String id = SurveyCsvExport.quotedId(survey.getId());
            destination.write(id);
            destination.write(',');
            destination.write(Integer.toString(survey.getCount()));
            destination.write(',');
            destination.write(Long.toString(survey.getBytes()));
            destination.write("\r\n");
        }
    }
}
