package com.atsj.survey.cli;

import java.util.HashSet;
import java.util.Set;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public class EqualityDemo {
    public static void main(String[] args) {
        AcceptedSurvey first = AcceptedSurvey.from(new SurveyRecord("SUR-1401", 10, 100L, 0, 0));
        AcceptedSurvey copy = AcceptedSurvey.from(new SurveyRecord(new String("SUR-1401"), 10, 100L, 0, 0));
        AcceptedSurvey changed = AcceptedSurvey.from(new SurveyRecord("SUR-1401", 12, 120L, 0, 0));
        Set<AcceptedSurvey> values = new HashSet<>();
        values.add(first);
        values.add(copy);
        System.out.println("Same reference=" + (first == copy));
        System.out.println("Same metadata=" + first.equals(copy));
        System.out.println("Changed metadata equal=" + first.equals(changed));
        System.out.println("Distinct values=" + values.size());
        if (!first.equals(copy) || values.size() != 1) {
            throw new AssertionError("Equal survey metadata must behave as one value");
        }
        System.out.println("Changed value added=" + values.add(changed));
        System.out.println("Distinct values after change=" + values.size());
    }
}
