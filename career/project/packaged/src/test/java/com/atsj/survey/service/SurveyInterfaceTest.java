package com.atsj.survey.service;

import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public class SurveyInterfaceTest {
    private static int passed;

    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }

    private static AcceptedSurvey survey(String id, int count) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, 0L, 0, 0));
    }

    // Test-only implementation of the read capability, not a writable store.
    private static final class FixedSnapshotSource implements SurveySnapshotSource {
        private final List<AcceptedSurvey> values;
        private int calls;

        private FixedSnapshotSource(List<AcceptedSurvey> values) {
            this.values = List.copyOf(values);
        }

        @Override
        public List<AcceptedSurvey> snapshot() {
            calls++;
            return values;
        }
    }

    public static void main(String[] args) {
        SurveyStore store = new SurveyRegistry();
        SurveySnapshotSource readOnly = store;
        SurveyInventoryReport report = new SurveyInventoryReport(readOnly);
        check(store.size() == 0 && readOnly.snapshot().isEmpty(), "empty store through interface");
        check(report.totalImages() == 0L, "empty inventory reports zero");
        AcceptedSurvey first = survey("SUR-1502", 10);
        AcceptedSurvey second = survey("SUR-1501", 20);
        check(store.register(first) && store.register(second), "register through interface");
        check(store.find(new String("SUR-1502")) == first, "exact ID lookup through interface");
        check(report.totalImages() == 30L, "real inventory sum");
        List<AcceptedSurvey> before = readOnly.snapshot();
        AcceptedSurvey replacement = survey("SUR-1502", 12);
        check(!store.register(replacement), "interface preserves insert-only rule");
        check(store.update(replacement), "interface accepts existing correction");
        check(report.totalImages() == 32L, "existing report reads fresh snapshot after update");
        check(store.find("SUR-1502") == replacement && store.size() == 2, "updated value and same size");
        check(before.get(0) == first && readOnly.snapshot().get(0) == replacement,
                "old snapshot retains old value");
        check(readOnly.snapshot().get(1) == second, "first-registration order retained");
        check(!store.update(survey("SUR-1599", 1)) && store.find("SUR-1599") == null,
                "missing correction does not insert");
        check(report.totalImages() == 32L, "rejected change leaves inventory intact");

        FixedSnapshotSource stub = new FixedSnapshotSource(
                List.of(survey("SUR-A", 7), survey("SUR-B", 11)));
        SurveyInventoryReport testReport = new SurveyInventoryReport(stub);
        check(stub.calls == 0, "constructor does not read data");
        check(testReport.totalImages() == 18L, "report accepts a different snapshot implementation");
        check(stub.calls == 1, "one snapshot per report invocation");
        check(testReport.totalImages() == 18L && stub.calls == 2, "second invocation takes a fresh snapshot");
        check(new SurveyInventoryReport(new FixedSnapshotSource(List.of())).totalImages() == 0L,
                "empty read-only source");
        FixedSnapshotSource large = new FixedSnapshotSource(
                List.of(survey("SUR-C", Integer.MAX_VALUE), survey("SUR-D", Integer.MAX_VALUE)));
        check(new SurveyInventoryReport(large).totalImages() == 4294967294L,
                "long total avoids int overflow");
        try {
            new SurveyInventoryReport(null);
            throw new AssertionError("Expected missing snapshot source");
        } catch (IllegalArgumentException e) {
            check("MISSING_SNAPSHOT_SOURCE".equals(e.getMessage()), "null dependency rejected");
        }
        System.out.println(passed + " checks passed");
    }
}
