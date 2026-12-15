package com.atsj.survey.cli;

import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyRegistry;

public class RegistryDemo {
    public static void main(String[] args) {
        SurveyRegistry registry = new SurveyRegistry();
        AcceptedSurvey original = AcceptedSurvey.from(new SurveyRecord("SUR-902", 10, 100L, 0, 0));
        AcceptedSurvey second = AcceptedSurvey.from(new SurveyRecord("SUR-901", 20, 200L, 0, 0));
        AcceptedSurvey duplicate = AcceptedSurvey.from(new SurveyRecord("SUR-902", 99, 990L, 0, 0));

        System.out.println("Register SUR-902=" + registry.register(original));
        System.out.println("Register SUR-901=" + registry.register(second));
        System.out.println("Duplicate SUR-902=" + registry.register(duplicate));
        System.out.println("Stored count=" + registry.find(new String("SUR-902")).getCount());

        AcceptedSurvey missing = registry.find("SUR-999");
        System.out.println("Missing SUR-999=" + (missing == null));
        List<AcceptedSurvey> before = registry.snapshot();
        AcceptedSurvey third = AcceptedSurvey.from(new SurveyRecord("SUR-903", 30, 300L, 0, 0));
        registry.register(third);
        System.out.println("Snapshot size=" + before.size() + " Registry size=" + registry.size());
        for (AcceptedSurvey survey : registry.snapshot()) {
            System.out.println(survey.getId() + " count=" + survey.getCount());
        }
    }
}
