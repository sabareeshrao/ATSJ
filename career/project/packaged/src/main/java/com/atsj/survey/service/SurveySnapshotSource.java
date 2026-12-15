package com.atsj.survey.service;

import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;

public interface SurveySnapshotSource {
    // Independent, unmodifiable values in first-registration order; never null.
    List<AcceptedSurvey> snapshot();
}
