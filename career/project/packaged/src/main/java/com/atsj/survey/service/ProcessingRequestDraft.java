package com.atsj.survey.service;

import java.util.Objects;
import com.atsj.survey.domain.AcceptedSurvey;

public record ProcessingRequestDraft(ProcessingReference reference, SurveyReviewValue survey) {
    public ProcessingRequestDraft {
        Objects.requireNonNull(reference, "MISSING_DRAFT_REFERENCE");
        Objects.requireNonNull(survey, "MISSING_DRAFT_SURVEY");
    }

    public static ProcessingRequestDraft prepare(SurveyStore store, String surveyId, String rawReference) {
        Objects.requireNonNull(store, "MISSING_SURVEY_STORE");
        ProcessingReference reference = ProcessingReference.parse(rawReference);
        AcceptedSurvey accepted = store.find(surveyId);
        if (accepted == null) throw new IllegalArgumentException("UNKNOWN_SURVEY_ID");
        return new ProcessingRequestDraft(reference, SurveyReviewValue.from(accepted));
    }
}
