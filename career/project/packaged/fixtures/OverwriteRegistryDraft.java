package com.atsj.survey.cli;

import java.util.Map;
import java.util.LinkedHashMap;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public class OverwriteRegistryDraft {
    public static void main(String[] args) {
        Map<String, AcceptedSurvey> byId = new LinkedHashMap<>();
        AcceptedSurvey original = AcceptedSurvey.from(new SurveyRecord("SUR-901", 10, 100L, 0, 0));
        AcceptedSurvey duplicate = AcceptedSurvey.from(new SurveyRecord("SUR-901", 99, 990L, 0, 0));
        byId.put(original.getId(), original);
        AcceptedSurvey previous = byId.put(duplicate.getId(), duplicate);
        System.out.println("Previous count=" + previous.getCount());
        System.out.println("Stored count=" + byId.get("SUR-901").getCount());
        System.out.println("Registry size=" + byId.size());
        if (byId.get("SUR-901") != original) {
            throw new AssertionError("Duplicate replaced original survey");
        }
    }
}
