package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.BatchSurveyStore.*;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class BatchSurveyStoreTest {
    private static int passed;
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }
    private static AcceptedSurvey survey(String id, int count) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, 10L * count, 0, 0));
    }
    private static Change insert(AcceptedSurvey survey) { return new Change(Operation.INSERT, survey); }
    private static Change replace(AcceptedSurvey survey) { return new Change(Operation.REPLACE, survey); }

    public static void main(String[] args) {
        BatchSurveyStore store = new BatchSurveyStore();
        SurveyStore single = store;
        var a = survey("SUR-B", 1);
        var b = survey("SUR-A", 2);
        check(single.register(a), "first ID registered through original interface");
        check(single.register(b), "second ID registered through original interface");
        check(!single.register(survey(new String("SUR-B"), 99)), "duplicate registration retains original");
        check(single.find(new String("SUR-B")) == a, "exact ID value lookup");
        check(single.find("sur-b") == null, "case-sensitive missing ID");
        check(!single.update(survey("SUR-MISSING", 9)), "single update does not insert");

        List<AcceptedSurvey> before = store.snapshot();
        var updated = survey(new String("SUR-B"), 3);
        var c = survey("SUR-C", 4);
        var d = survey("SUR-D", 5);
        List<Change> changes = new ArrayList<>(List.of(insert(c), replace(updated), insert(d)));
        check(store.apply(changes).equals(new Applied(2, 1, 4)), "typed mixed batch counts");
        changes.clear();
        check(store.size() == 4, "caller list independent after publication");
        check(store.snapshot().equals(List.of(updated, b, c, d)), "first-registration order and input-order appends");
        check(store.find("SUR-B") == updated, "replacement keeps exact identity");
        check(before.equals(List.of(a, b)), "retained snapshot keeps prior values");
        check(before.getFirst() == a, "old value identity preserved");
        try { store.snapshot().clear(); throw new AssertionError("mutable snapshot"); }
        catch (UnsupportedOperationException expected) { check(true, "published snapshot unmodifiable"); }
        check(store.apply(List.of()).equals(new Applied(0, 0, 4)), "empty batch no-op");

        var published = store.snapshot();
        var e = survey("SUR-E", 6);
        check(store.apply(List.of(insert(e), insert(a))).equals(
                new Rejected(1, "SUR-B", Reason.ALREADY_REGISTERED)), "late existing duplicate typed rejection");
        check(store.snapshot().equals(published) && store.find("SUR-E") == null, "existing duplicate discards staged prefix");
        check(store.apply(List.of(replace(a), replace(survey("SUR-MISS", 7)))).equals(
                new Rejected(1, "SUR-MISS", Reason.NOT_REGISTERED)), "missing replacement typed rejection");
        check(store.find("SUR-B") == updated && store.snapshot().equals(published), "missing replacement discards previous replacement");
        check(store.apply(List.of(insert(e), replace(survey(new String("SUR-E"), 8)))).equals(
                new Rejected(1, "SUR-E", Reason.REPEATED_BATCH_ID)), "same ID rejected across different commands");
        check(store.snapshot().equals(published), "repeated ID does not publish staged insert");
        check(store.apply(List.of(replace(a), replace(updated))).equals(
                new Rejected(1, "SUR-B", Reason.REPEATED_BATCH_ID)), "duplicate replacement ID rejected");
        check(store.find("SUR-B") == updated, "repeated replacement retains current version");
        check(store.apply(Arrays.asList(insert(e), null)).equals(
                new Rejected(1, null, Reason.NULL_CHANGE)), "null element typed rejection at exact index");
        check(store.snapshot().equals(published), "null element discards prefix");
        try { store.apply(null); throw new AssertionError("null accepted"); }
        catch (IllegalArgumentException ex) { check("MISSING_CHANGES".equals(ex.getMessage()), "null list rejected explicitly"); }
        try { new Change(null, a); throw new AssertionError("null operation accepted"); }
        catch (NullPointerException ex) { check("MISSING_OPERATION".equals(ex.getMessage()), "null operation rejected"); }
        try { new Change(Operation.INSERT, null); throw new AssertionError("null survey accepted"); }
        catch (NullPointerException ex) { check("MISSING_ACCEPTED_SURVEY".equals(ex.getMessage()), "null survey rejected"); }

        var lower = survey("sur-b", 6);
        check(store.apply(List.of(insert(lower))).equals(new Applied(1, 0, 5)), "case variant remains distinct exact ID");
        check(store.find("sur-b") == lower && store.find("SUR-B") == updated, "case variant does not replace original");
        check(store.snapshot().equals(List.of(updated, b, c, d, lower)), "ordered case variant appended");
        check(single.update(a), "legacy single update delegates after batch publication");
        check(store.snapshot().equals(List.of(a, b, c, d, lower)), "legacy update preserves order after batch");
        check(store.apply(List.of(replace(updated))).equals(new Applied(0, 1, 5)), "replacement only batch");
        check(store.snapshot().equals(List.of(updated, b, c, d, lower)), "replacement only keeps registration order");
        check(new BatchSurveyStore().size() == 0, "separate owner separate state");

        String report = SurveyInventoryTextReport.render(single.snapshot(), ignored -> true);
        String expected = """
                INVENTORY REPORT
                row id="SUR-B" images=3 bytes=30
                row id="SUR-A" images=2 bytes=20
                row id="SUR-C" images=4 bytes=40
                row id="SUR-D" images=5 bytes=50
                row id="sur-b" images=6 bytes=60
                TOTAL surveys=5 images=20 bytes=200
                """;
        check(report.equals(expected), "existing inventory renderer consumes exact ordered accepted snapshot");
        System.out.print(report);
        System.out.println(passed + " checks passed");
    }
}
