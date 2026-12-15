package com.atsj.survey.service;

import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public class SurveyUpdateEqualityTest {
    private static int passed;

    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }

    private static AcceptedSurvey survey(String id, int count, long bytes, double lat, double lon) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, bytes, lat, lon));
    }

    public static void main(String[] args) {
        SurveyRegistry registry = new SurveyRegistry();
        AcceptedSurvey first = survey("SUR-1402", 10, 100L, 0, 0);
        AcceptedSurvey second = survey("SUR-1401", 20, 200L, 0, 0);
        AcceptedSurvey replacement = survey(new String("SUR-1402"), 12, 120L, 0, 0);
        registry.register(first);
        registry.register(second);
        List<AcceptedSurvey> before = registry.snapshot();
        check(!registry.register(replacement), "register still refuses duplicate");
        check(registry.find("SUR-1402") == first, "duplicate retains original reference");
        check(registry.update(replacement), "explicit existing update succeeds");
        check(registry.find("SUR-1402") == replacement, "replacement stored by exact ID");
        check(registry.size() == 2, "update maintains size");
        check(registry.snapshot().get(0) == replacement && registry.snapshot().get(1) == second,
                "update preserves insertion order");
        check(before.get(0) == first && before.get(0).getCount() == 10, "old snapshot keeps old value");
        check(!registry.update(survey("SUR-1499", 1, 10L, 0, 0)), "missing update refused");
        check(registry.find("SUR-1499") == null && registry.size() == 2, "missing update does not insert");
        check(!registry.update(survey("sur-1402", 1, 10L, 0, 0)), "case-sensitive update");
        try {
            registry.update(null);
            throw new AssertionError("Expected missing accepted survey");
        } catch (IllegalArgumentException e) {
            check("MISSING_ACCEPTED_SURVEY".equals(e.getMessage()), "null replacement rejected");
        }

        AcceptedSurvey copy = survey(new String("SUR-1402"), 10, 100L, 0, 0);
        AcceptedSurvey third = survey("SUR-1402", 10, 100L, 0, 0);
        check(first != copy && first.equals(copy), "distinct references equal by value");
        check(first.equals(first), "reflexive");
        check(first.equals(copy) && copy.equals(first), "symmetric");
        check(first.equals(copy) && copy.equals(third) && first.equals(third), "transitive");
        check(first.equals(copy) && first.equals(copy), "consistent immutable comparison");
        check(!first.equals(null), "not equal to null");
        check(!first.equals("SUR-1402"), "not equal to another type");
        check(!first.equals(replacement), "same ID with changed metadata is unequal");
        check(!first.equals(survey("SUR-1403", 10, 100L, 0, 0)), "ID participates in equality");
        check(!first.equals(survey("SUR-1402", 11, 100L, 0, 0)), "count participates in equality");
        check(!first.equals(survey("SUR-1402", 10, 101L, 0, 0)), "bytes participate in equality");
        check(!first.equals(survey("SUR-1402", 10, 100L, 1, 0)), "latitude participates in equality");
        check(!first.equals(survey("SUR-1402", 10, 100L, 0, 1)), "longitude participates in equality");
        check(!first.equals(survey("SUR-1402", 10, 100L, -0.0, 0)), "signed zero is distinct");
        check(first.hashCode() == copy.hashCode(), "equal values have equal hashes");
        check(first.hashCode() == first.hashCode(), "hash stable for immutable value");
        Set<AcceptedSurvey> set = new HashSet<>();
        check(set.add(first) && !set.add(copy) && set.size() == 1, "HashSet deduplicates equal values");
        check(set.add(replacement) && set.size() == 2, "HashSet keeps changed metadata");
        Map<AcceptedSurvey, String> valueIndex = new HashMap<>();
        valueIndex.put(first, "original");
        check("original".equals(valueIndex.get(copy)), "HashMap finds equal value key");
        check(valueIndex.get(replacement) == null, "different metadata is a different value key");
        check(registry.find("SUR-1402") == replacement && registry.size() == 2,
                "registry identity remains ID based");
        System.out.println(passed + " checks passed");
    }
}
