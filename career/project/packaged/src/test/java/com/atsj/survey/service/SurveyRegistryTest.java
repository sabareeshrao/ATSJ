package com.atsj.survey.service;

import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public class SurveyRegistryTest {
    private static int passed;

    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }

    private static AcceptedSurvey survey(String id, int count) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, 100L, 0, 0));
    }

    public static void main(String[] args) {
        SurveyRegistry registry = new SurveyRegistry();
        check(registry.size() == 0 && registry.snapshot().isEmpty(), "empty registry");
        AcceptedSurvey first = survey("SUR-902", 10);
        AcceptedSurvey second = survey("SUR-901", 20);
        check(registry.register(first), "first registration");
        check(registry.register(second), "second registration");
        check(!registry.register(survey(new String("SUR-902"), 99)), "duplicate refused by ID value");
        check(registry.size() == 2, "duplicate leaves size unchanged");
        check(registry.find(new String("SUR-902")) == first, "original reference retained");
        check(registry.find("SUR-902").getCount() == 10, "original metadata retained");
        check(registry.find("SUR-999") == null, "missing valid ID");
        check(registry.find("sur-902") == null, "case-sensitive lookup");
        check(registry.find(" SUR-902 ") == null, "no silent trimming");
        check(new SurveyRegistry().size() == 0, "separate registry instance");

        try {
            registry.register(null);
            throw new AssertionError("Expected missing accepted survey");
        } catch (IllegalArgumentException e) {
            check("MISSING_ACCEPTED_SURVEY".equals(e.getMessage()), "null survey rejected");
        }
        for (String id : new String[]{null, "", " "}) {
            try {
                registry.find(id);
                throw new AssertionError("Expected invalid ID");
            } catch (IllegalArgumentException e) {
                check("INVALID_ID".equals(e.getMessage()), "invalid lookup ID: " + String.valueOf(id));
            }
        }

        List<AcceptedSurvey> before = registry.snapshot();
        check(before.get(0) == first && before.get(1) == second, "insertion order not sorted");
        AcceptedSurvey third = survey("SUR-903", 30);
        check(registry.register(third), "registration after rejected inputs");
        check(before.size() == 2 && registry.size() == 3, "snapshot independent of later additions");
        check(registry.snapshot().get(2) == third, "new snapshot includes third survey");
        try {
            before.add(third);
            throw new AssertionError("Expected unmodifiable snapshot");
        } catch (UnsupportedOperationException e) {
            check(true, "snapshot mutation refused");
        }
        check(before.size() == 2 && registry.size() == 3, "failed mutation leaves state unchanged");
        System.out.println(passed + " checks passed");
    }
}
