package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.domain.SurveySubmission;

public final class SubmissionService {
    public static SurveySubmission prepare(SurveyRecord raw) {
        return new SurveySubmission(AcceptedSurvey.from(raw));
    }
    public static SurveySubmission prepare(SurveyRecord raw, String source) {
        return new SurveySubmission(AcceptedSurvey.from(raw), source);
    }
}
