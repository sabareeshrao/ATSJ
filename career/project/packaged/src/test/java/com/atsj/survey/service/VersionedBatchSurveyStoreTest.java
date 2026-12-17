package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.BatchSurveyStore.*;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public final class VersionedBatchSurveyStoreTest {
    private static int passed;
    private static void require(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
    }
    private static void check(boolean condition, String label) {
        require(condition, label);
        passed++;
        System.out.println("PASS " + label);
    }
    private static AcceptedSurvey survey(String id, int count) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, count * 10L, 0, 0));
    }
    private static Change insert(String id, int count) { return new Change(Operation.INSERT, survey(id, count)); }
    private static Change replace(String id, int count) { return new Change(Operation.REPLACE, survey(id, count)); }
    private static long version(BatchSurveyStore store) { return store.versionedSnapshot().version(); }

    private static void generationRules() {
        BatchSurveyStore store = new BatchSurveyStore();
        check(store.versionedSnapshot().equals(new VersionedSnapshot(0, List.of())), "empty registry starts at version 0");
        var a = survey("A", 1);
        check(store.register(a) && version(store) == 1, "legacy register advances version once");
        var first = store.versionedSnapshot();
        check(!store.register(a) && !store.update(survey("MISSING", 1)) && version(store) == 1,
                "duplicate insert and absent update do not advance version");
        check(store.update(a) && version(store) == 2, "accepted equal replacement advances write-event generation");
        check(store.apply(List.of(replace("A", 3), insert("B", 2))).equals(new Applied(1, 1, 2))
                && version(store) == 3, "mixed nonempty batch advances generation once, not per command");
        check(store.snapshot().equals(List.of(survey("A", 3), survey("B", 2))), "mixed batch preserves insertion order");
        var committed = store.versionedSnapshot();
        check(store.apply(List.of(insert("C", 2), insert("A", 8))).equals(new Rejected(1, "A", Reason.ALREADY_REGISTERED))
                && store.versionedSnapshot().equals(committed), "late typed rejection publishes neither prefix nor version");
        check(store.apply(List.of()).equals(new Applied(0, 0, 2)) && version(store) == 3,
                "unconditional empty batch leaves generation unchanged");
        check(first.equals(new VersionedSnapshot(1, List.of(a))), "retained snapshot preserves prior generation and values");
        try { first.surveys().clear(); throw new AssertionError("mutable snapshot"); }
        catch (UnsupportedOperationException expected) { check(true, "snapshot values are unmodifiable"); }
        var owned = new ArrayList<>(List.of(a));
        var independent = new VersionedSnapshot(8, owned);
        owned.clear();
        check(independent.surveys().equals(List.of(a)), "record constructor defensively owns caller list");
        try { store.applyIfVersion(-1, List.of()); throw new AssertionError("negative version accepted"); }
        catch (IllegalArgumentException expected) { check("INVALID_EXPECTED_VERSION".equals(expected.getMessage()), "negative expected version rejected"); }
        try { store.applyIfVersion(3, null); throw new AssertionError("null list accepted"); }
        catch (IllegalArgumentException expected) { check("MISSING_CHANGES".equals(expected.getMessage()), "null conditional commands rejected"); }
        check(store.register(survey("C", 1)) && store.applyIfVersion(3, List.of(replace("A", 8)))
                .equals(new StaleVersion(3, 4)), "legacy insert invalidates the older conditional token");
        check(store.update(survey("C", 2)) && store.applyIfVersion(4, List.of(replace("A", 8)))
                .equals(new StaleVersion(4, 5)), "legacy update invalidates the older conditional token");
        check(store.apply(List.of(replace("C", 3))).equals(new Applied(0, 1, 3))
                && store.applyIfVersion(5, List.of(replace("A", 8))).equals(new StaleVersion(5, 6)),
                "unconditional batch invalidates the older conditional token");
    }

    private static void preconditionRules() {
        var store = new BatchSurveyStore();
        store.register(survey("A", 1));
        check(store.applyIfVersion(0, Arrays.asList(insert("X", 1), null)).equals(new StaleVersion(0, 1))
                && store.find("X") == null && version(store) == 1, "stale version wins over contained command validation");
        check(store.applyIfVersion(0, List.of()).equals(new StaleVersion(0, 1)), "stale empty batch also rejects");
        check(store.applyIfVersion(1, List.of()).equals(new VersionMatched(new Applied(0, 0, 1), 1)),
                "matched empty batch returns same version");
        check(store.applyIfVersion(1, Arrays.asList(insert("X", 1), null))
                .equals(new VersionMatched(new Rejected(1, null, Reason.NULL_CHANGE), 1))
                && store.find("X") == null, "matched malformed command preserves exact rejection and version");
        check(store.applyIfVersion(1, List.of(replace("MISSING", 1)))
                .equals(new VersionMatched(new Rejected(0, "MISSING", Reason.NOT_REGISTERED), 1)),
                "matched missing replacement remains a business rejection");
        check(store.applyIfVersion(1, List.of(replace("A", 2), insert("B", 3)))
                .equals(new VersionMatched(new Applied(1, 1, 2), 2)), "matched mixed batch publishes one new generation");
        check(version(store) == 2 && store.snapshot().equals(List.of(survey("A", 2), survey("B", 3))),
                "version and committed ordered values agree");
    }

    private static void competingIntents() throws Exception {
        var pool = Executors.newFixedThreadPool(2);
        try {
            for (int round = 0; round < 64; round++) {
                var store = new BatchSurveyStore();
                store.register(survey("PAIR", 1));
                var left = store.versionedSnapshot();
                var right = store.versionedSnapshot();
                var ready = new CountDownLatch(2);
                var go = new CountDownLatch(1);
                var a = pool.submit(() -> {
                    ready.countDown();
                    require(go.await(10, TimeUnit.SECONDS), "start timeout");
                    return store.applyIfVersion(left.version(), List.of(insert("LEFT", 1),
                            replace("PAIR", left.surveys().getFirst().getCount() + 1)));
                });
                var b = pool.submit(() -> {
                    ready.countDown();
                    require(go.await(10, TimeUnit.SECONDS), "start timeout");
                    return store.applyIfVersion(right.version(), List.of(insert("RIGHT", 1),
                            replace("PAIR", right.surveys().getFirst().getCount() + 1)));
                });
                try {
                    require(ready.await(10, TimeUnit.SECONDS), "workers ready");
                    go.countDown();
                    ConditionalResult ra = a.get(10, TimeUnit.SECONDS);
                    ConditionalResult rb = b.get(10, TimeUnit.SECONDS);
                    boolean aWon = ra instanceof VersionMatched;
                    require(aWon != (rb instanceof VersionMatched), "one matched and one stale");
                    require((aWon ? ra : rb).equals(new VersionMatched(new Applied(1, 1, 2), 2)), "winner exact outcome");
                    require((aWon ? rb : ra).equals(new StaleVersion(1, 2)), "loser exact expected and actual version");
                    require(store.find(aWon ? "RIGHT" : "LEFT") == null, "stale entire batch publishes no prefix");
                    require(store.versionedSnapshot().equals(new VersionedSnapshot(2,
                            List.of(survey("PAIR", 2), survey(aWon ? "LEFT" : "RIGHT", 1)))), "coherent winner snapshot");
                    var fresh = store.versionedSnapshot();
                    var recomputed = replace("PAIR", fresh.surveys().getFirst().getCount() + 1);
                    require(store.applyIfVersion(fresh.version(), List.of(recomputed))
                            .equals(new VersionMatched(new Applied(0, 1, 2), 3)), "explicit reread and recompute");
                    require(store.find("PAIR").getCount() == 3 && version(store) == 3, "both intended increments retained");
                } finally {
                    go.countDown();
                    if (!a.isDone()) a.cancel(true);
                    if (!b.isDone()) b.cancel(true);
                }
            }
        } finally {
            pool.shutdownNow();
            require(pool.awaitTermination(10, TimeUnit.SECONDS), "executor termination");
        }
        check(true, "64 same-version competitions have one matched outcome and one stale 1/2 outcome");
        check(true, "stale batch publishes no prefix and winner snapshot is coherent");
        check(true, "explicit reread and recomputation restores intended count 3 at version 3");
        check(pool.isTerminated(), "competing-intention executor terminated");
    }

    private static void coherentVersionedReaders() throws Exception {
        var store = new BatchSurveyStore();
        store.apply(List.of(insert("A", 1), insert("B", 1)));
        var pool = Executors.newFixedThreadPool(2);
        var firstCommit = new CountDownLatch(1);
        var firstRead = new CountDownLatch(1);
        try {
            var writer = pool.submit(() -> {
                for (int count = 2; count <= 257; count++) {
                    require(store.apply(List.of(replace("A", count), replace("B", count)))
                            .equals(new Applied(0, 2, 2)), "paired write");
                    if (count == 2) {
                        firstCommit.countDown();
                        require(firstRead.await(10, TimeUnit.SECONDS), "reader handshake timeout");
                    }
                }
                return 256;
            });
            var reader = pool.submit(() -> {
                require(firstCommit.await(10, TimeUnit.SECONDS), "first commit timeout");
                require(store.versionedSnapshot().version() == 2, "observe first committed generation");
                firstRead.countDown();
                for (int n = 0; n < 512; n++) {
                    var snap = store.versionedSnapshot();
                    require(snap.surveys().size() == 2
                            && snap.surveys().get(0).getId().equals("A") && snap.surveys().get(1).getId().equals("B")
                            && snap.surveys().stream().allMatch(v -> v.getCount() == snap.version()),
                            "version and both payloads must be from one committed generation");
                }
                return 512;
            });
            try {
                check(writer.get(10, TimeUnit.SECONDS) == 256 && reader.get(10, TimeUnit.SECONDS) == 512,
                        "256 paired commits and 512 coherent version/payload reader snapshots");
            } finally {
                if (!writer.isDone()) writer.cancel(true);
                if (!reader.isDone()) reader.cancel(true);
            }
        } finally {
            pool.shutdownNow();
            require(pool.awaitTermination(10, TimeUnit.SECONDS), "reader executor termination");
        }
        check(store.versionedSnapshot().equals(new VersionedSnapshot(257, List.of(survey("A", 257), survey("B", 257)))),
                "final version and paired values equal 257");
    }

    private static void overflowBoundary() throws Exception {
        var store = new BatchSurveyStore();
        store.register(survey("A", 1));
        // Isolated non-concurrent test fixture only: simulate an infeasible number of prior writes.
        var field = BatchSurveyStore.class.getDeclaredField("version");
        field.setAccessible(true);
        field.setLong(store, Long.MAX_VALUE);
        var before = store.versionedSnapshot();
        try { store.register(survey("B", 2)); throw new AssertionError("version wrapped"); }
        catch (ArithmeticException expected) { check(store.versionedSnapshot().equals(before), "legacy insert overflow fails before mutation"); }
        try { store.update(survey("A", 2)); throw new AssertionError("version wrapped"); }
        catch (ArithmeticException expected) { check(store.versionedSnapshot().equals(before), "legacy update overflow fails before mutation"); }
        try { store.applyIfVersion(Long.MAX_VALUE, List.of(replace("A", 2), insert("B", 2))); throw new AssertionError("version wrapped"); }
        catch (ArithmeticException expected) { check(store.versionedSnapshot().equals(before), "batch overflow fails before publication"); }
        check(store.applyIfVersion(Long.MAX_VALUE, List.of()).equals(new VersionMatched(new Applied(0, 0, 1), Long.MAX_VALUE))
                && !store.register(survey("A", 1)) && !store.update(survey("MISSING", 2))
                && store.versionedSnapshot().equals(before), "no-op and rejected legacy operations still work at max version");
    }

    private static void portCompatibility() throws Exception {
        var store = new BatchSurveyStore();
        VersionedSurveyBatchPort port = new LocalSurveyBatchAdapter(store);
        SurveyBatchWritePort legacy = port;
        var a = new SurveyBatchWritePort.Change(SurveyBatchWritePort.Operation.INSERT, survey("A", 1));
        var replacement = new SurveyBatchWritePort.Change(SurveyBatchWritePort.Operation.REPLACE, survey("A", 2));
        check(legacy.submit(List.of(a)).equals(new SurveyBatchWritePort.Applied(1, 0, 1)), "legacy application port remains compatible");
        var snapshot = port.versionedSnapshot();
        check(snapshot.equals(new VersionedSurveyBatchPort.VersionedSnapshot(1, List.of(survey("A", 1)))),
                "application-owned coherent versioned snapshot");
        check(port.submitIfVersion(snapshot.version(), List.of(replacement))
                .equals(new VersionedSurveyBatchPort.VersionMatched(new SurveyBatchWritePort.Applied(0, 1, 1), 2)),
                "adapter translates matched outcome without concrete store types");
        check(port.submitIfVersion(snapshot.version(), List.of(replacement)).equals(new VersionedSurveyBatchPort.StaleVersion(1, 2)),
                "adapter translates stale expected/actual outcome");
        check(port.submitIfVersion(2, List.of(a)).equals(new VersionedSurveyBatchPort.VersionMatched(
                new SurveyBatchWritePort.Rejected(0, "A", SurveyBatchWritePort.Reason.ALREADY_REGISTERED), 2)),
                "adapter preserves matched business rejection and version");
        check(snapshot.surveys().getFirst().getCount() == 1 && port.versionedSnapshot().surveys().getFirst().getCount() == 2,
                "port prior snapshot remains unchanged");
    }

    public static void main(String[] args) throws Exception {
        generationRules();
        preconditionRules();
        competingIntents();
        coherentVersionedReaders();
        overflowBoundary();
        portCompatibility();
        System.out.println(passed + " checks passed");
    }
}
