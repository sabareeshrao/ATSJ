package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;

public enum SurveyImageBand {
    SMALL, MEDIUM, LARGE;

    public static SurveyImageBand classify(AcceptedSurvey survey) {
        int images = survey.getCount();
        if (images < 10) return SMALL;
        if (images < 20) return MEDIUM;
        return LARGE;
    }
}
