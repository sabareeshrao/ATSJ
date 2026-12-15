package com.atsj.survey.cli;

import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyRegistry;

public class UpdateDemo {
    public static void main(String[] args) {
        SurveyRegistry registry = new SurveyRegistry();
        AcceptedSurvey original = AcceptedSurvey.from(new SurveyRecord("SUR-1402", 10, 100L, 0, 0));
        AcceptedSurvey second = AcceptedSurvey.from(new SurveyRecord("SUR-1401", 20, 200L, 0, 0));
        AcceptedSurvey corrected = AcceptedSurvey.from(new SurveyRecord(new String("SUR-1402"), 12, 120L, 0, 0));
        registry.register(original);
        registry.register(second);
        List<AcceptedSurvey> before = registry.snapshot();
        System.out.println("Duplicate registration=" + registry.register(corrected));
        System.out.println("Explicit update=" + registry.update(corrected));
        System.out.println("Old snapshot count=" + before.get(0).getCount());
        System.out.println("Current count=" + registry.find("SUR-1402").getCount());
        AcceptedSurvey missing = AcceptedSurvey.from(new SurveyRecord("SUR-1499", 5, 50L, 0, 0));
        System.out.println("Missing update=" + registry.update(missing));
        System.out.println("Registry size=" + registry.size());
        for (AcceptedSurvey value : registry.snapshot()) {
            System.out.println(value.getId() + " count=" + value.getCount());
        }
    }
}
