package com.atsj.survey.service;

import java.util.Comparator;
import com.atsj.survey.domain.AcceptedSurvey;

public final class SurveyOrders {
    private SurveyOrders() {}

    public static final Comparator<AcceptedSurvey> BY_IMAGES_DESC =
            Comparator.comparingInt(AcceptedSurvey::getCount)
                    .reversed()
                    .thenComparing(AcceptedSurvey::getId);

    public static final Comparator<AcceptedSurvey> BY_BYTES_DESC = (left, right) -> {
        int byBytes = Long.compare(right.getBytes(), left.getBytes());
        return byBytes != 0 ? byBytes : left.getId().compareTo(right.getId());
    };
}
