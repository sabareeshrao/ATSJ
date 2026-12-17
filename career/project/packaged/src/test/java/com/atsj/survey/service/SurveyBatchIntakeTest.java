package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyBatchIntake.*;
import com.atsj.survey.service.SurveyBatchWritePort.*;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class SurveyBatchIntakeTest {
    private static int passed;
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }
    private static SurveyRecord raw(String id, int count) {
        return new SurveyRecord(id, count, count * 10L, 0, 0);
    }
    private static Request insert(String id, int count) { return new Request(Operation.INSERT, raw(id, count)); }
    private static Request replace(String id, int count) { return new Request(Operation.REPLACE, raw(id, count)); }

    // A narrow recording test double; no registry allocation or fixture infrastructure.
    private static final class RecordingWriter implements SurveyBatchWritePort {
        int calls;
        List<Change> seen;
        Result next = new Applied(1, 1, 3);
        WriteFailure failure;
        @Override public Result submit(List<Change> changes) throws WriteFailure {
            calls++;
            seen = changes;
            if (failure != null) throw failure;
            return next;
        }
    }

    public static void main(String[] args) throws WriteFailure {
        RecordingWriter fake = new RecordingWriter();
        SurveyBatchIntake intake = new SurveyBatchIntake(fake);
        check(intake.submit(List.of()).equals(new NoChanges()), "empty request does not invent store totals");
        check(fake.calls == 0, "empty list does not call writer");
        try { intake.submit(null); throw new AssertionError("null list accepted"); }
        catch (IllegalArgumentException e) { check("MISSING_REQUESTS".equals(e.getMessage()), "null input list rejected"); }
        try { new SurveyBatchIntake(null); throw new AssertionError("null dependency accepted"); }
        catch (NullPointerException e) { check("MISSING_BATCH_WRITER".equals(e.getMessage()), "mandatory writer constructor dependency"); }

        Request good = insert("SUR-GOOD", 2);
        check(intake.submit(List.of(good, insert("SUR-BAD", 0))).equals(new Invalid(1, "INVALID_COUNT")),
                "late invalid domain record returns exact index and code");
        check(fake.calls == 0 && fake.seen == null, "late invalid record cannot publish valid prefix");
        check(intake.submit(Arrays.asList(good, null)).equals(new Invalid(1, "MISSING_REQUEST")), "null request indexed");
        check(intake.submit(List.of(good, new Request(null, raw("SUR-OP", 2)))).equals(new Invalid(1, "MISSING_OPERATION")),
                "missing operation indexed");
        check(intake.submit(List.of(good, new Request(Operation.REPLACE, null))).equals(new Invalid(1, "MISSING_RECORD")),
                "missing raw record indexed");
        check(intake.submit(List.of(new Request(Operation.INSERT, new SurveyRecord("SUR-COORD", 1, 10L, Double.NaN, 0))))
                .equals(new Invalid(0, "INVALID_LATITUDE")), "domain coordinate validation reused");
        check(fake.calls == 0, "all input rejection paths make zero calls");

        List<Request> caller = new ArrayList<>(List.of(good, replace("SUR-OLD", 4)));
        check(intake.submit(caller).equals(new Submitted(new Applied(1, 1, 3))), "successful result passed through");
        check(fake.calls == 1, "complete batch uses exactly one port call");
        check(fake.seen.size() == 2, "both accepted commands transferred");
        check(fake.seen.get(0).operation() == Operation.INSERT && fake.seen.get(1).operation() == Operation.REPLACE,
                "operation and encounter order retained");
        check(fake.seen.get(0).survey().getId().equals("SUR-GOOD") && fake.seen.get(0).survey().getCount() == 2,
                "accepted domain value passed, not raw request");
        check(fake.seen.get(1).survey().getId().equals("SUR-OLD") && fake.seen.get(1).survey().getCount() == 4,
                "replacement metadata retained");
        caller.clear();
        check(fake.seen.size() == 2, "caller list mutation does not affect submitted commands");
        try { fake.seen.clear(); throw new AssertionError("mutable port input"); }
        catch (UnsupportedOperationException expected) { check(true, "port receives immutable list"); }

        fake.next = new Rejected(1, "SUR-OLD", Reason.NOT_REGISTERED);
        check(intake.submit(List.of(good, replace("SUR-OLD", 4))).equals(new Submitted(fake.next)), "business rejection retained");
        check(fake.calls == 2, "rejection not retried");
        var failure = new WriteFailure("IO_UNCERTAIN", new IOException("connection lost"));
        fake.failure = failure;
        try { intake.submit(List.of(good)); throw new AssertionError("failure swallowed"); }
        catch (WriteFailure error) {
            check(error == failure, "same checked infrastructure failure propagated");
            check(error.getCause() == failure.getCause(), "original cause retained");
        }
        check(fake.calls == 3, "infrastructure failure not blindly retried");
        fake.failure = null;
        fake.next = null;
        try { intake.submit(List.of(good)); throw new AssertionError("null result accepted"); }
        catch (NullPointerException error) { check("MISSING_WRITE_RESULT".equals(error.getMessage()), "broken port implementation fails loudly"); }
        check(fake.calls == 4, "broken result not retried");

        // Substitute the real outbound adapter at the composition edge.
        BatchSurveyStore store = new BatchSurveyStore();
        store.register(AcceptedSurvey.from(raw("SUR-B", 1)));
        store.register(AcceptedSurvey.from(raw("SUR-A", 2)));
        SurveyBatchIntake local = new SurveyBatchIntake(new LocalSurveyBatchAdapter(store));
        check(local.submit(List.of(replace("SUR-B", 3), insert("SUR-C", 4)))
                .equals(new Submitted(new Applied(1, 1, 3))), "real adapter translates successful mixed batch");
        check(store.snapshot().stream().map(AcceptedSurvey::getId).toList().equals(List.of("SUR-B", "SUR-A", "SUR-C")),
                "real adapter keeps existing registry order");
        check(store.find("SUR-B").getCount() == 3, "real replacement applied");
        var accepted = store.snapshot();
        check(local.submit(List.of(insert("SUR-D", 5), insert("SUR-A", 6)))
                .equals(new Submitted(new Rejected(1, "SUR-A", Reason.ALREADY_REGISTERED))), "duplicate maps typed reason and index");
        check(store.snapshot().equals(accepted) && store.find("SUR-D") == null, "real duplicate discards prefix");
        check(local.submit(List.of(replace("SUR-B", 7), replace("SUR-MISSING", 9)))
                .equals(new Submitted(new Rejected(1, "SUR-MISSING", Reason.NOT_REGISTERED))), "missing replacement maps typed reason");
        check(store.snapshot().equals(accepted), "real missing replacement discards prefix");
        check(local.submit(List.of(insert("SUR-X", 7), replace("SUR-X", 8)))
                .equals(new Submitted(new Rejected(1, "SUR-X", Reason.REPEATED_BATCH_ID))), "repeated exact ID maps typed reason");
        check(store.snapshot().equals(accepted), "real repeated ID discards prefix");
        check(local.submit(List.of(insert("SUR-Z", 2), insert("SUR-INVALID", 0)))
                .equals(new Invalid(1, "INVALID_COUNT")), "late invalid raw input blocked before real adapter");
        check(store.snapshot().equals(accepted) && store.find("SUR-Z") == null, "late invalid raw input leaves real state intact");
        try { new LocalSurveyBatchAdapter(null); throw new AssertionError("null store accepted"); }
        catch (NullPointerException error) { check("MISSING_BATCH_STORE".equals(error.getMessage()), "adapter requires store at edge"); }
        System.out.println(passed + " checks passed");
    }
}
