package com.atsj.survey.cli;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.service.SurveyStore;
import com.atsj.survey.service.SurveyInventoryReport;

public class RegistryInterfaceDemo {
    public static void main(String[] args) {
        SurveyStore store = new SurveyRegistry();
        SurveyInventoryReport report = new SurveyInventoryReport(store);
        AcceptedSurvey first = AcceptedSurvey.from(new SurveyRecord("SUR-1502", 10, 100L, 0, 0));
        AcceptedSurvey second = AcceptedSurvey.from(new SurveyRecord("SUR-1501", 20, 200L, 0, 0));
        System.out.println("Empty inventory=" + report.totalImages());
        System.out.println("Registered first=" + store.register(first));
        System.out.println("Registered second=" + store.register(second));
        System.out.println("Before correction total=" + report.totalImages());
        AcceptedSurvey corrected = AcceptedSurvey.from(new SurveyRecord("SUR-1502", 12, 120L, 0, 0));
        System.out.println("Duplicate refused=" + !store.register(corrected));
        System.out.println("Correction accepted=" + store.update(corrected));
        System.out.println("After correction total=" + report.totalImages());
        System.out.println("Stored count=" + store.find("SUR-1502").getCount());
        System.out.println("Registry size=" + store.size());
    }
}
