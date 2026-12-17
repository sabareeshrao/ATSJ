package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.BatchSurveyStore.*;
import java.util.List;
import java.util.Set;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;

/** Bounded concurrency regression: observable contracts, not a throughput benchmark. */
public final class ConcurrentBatchSurveyStoreTest {
    private static final int ROUNDS = 64;
    private static final int SEED = 128;
    private static final int TIMEOUT_SECONDS = 10;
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
        return AcceptedSurvey.from(new SurveyRecord(id, count, 10L * count, 0, 0));
    }
    private static Change insert(String id, int count) {
        return new Change(Operation.INSERT, survey(id, count));
    }
    private static Change replace(String id, int count) {
        return new Change(Operation.REPLACE, survey(id, count));
    }
    private static List<String> ids(List<AcceptedSurvey> values) {
        return values.stream().map(AcceptedSurvey::getId).toList();
    }
    private static void await(CountDownLatch gate) throws InterruptedException {
        if (!gate.await(TIMEOUT_SECONDS, TimeUnit.SECONDS)) throw new AssertionError("LATCH_TIMEOUT");
    }
    private record Pair<A, B>(A first, B second) {}
    private static <A, B> Pair<A, B> race(ExecutorService pool, Callable<A> a, Callable<B> b)
            throws Exception {
        CountDownLatch ready = new CountDownLatch(2);
        CountDownLatch go = new CountDownLatch(1);
        Future<A> left = pool.submit(() -> { ready.countDown(); await(go); return a.call(); });
        Future<B> right = pool.submit(() -> { ready.countDown(); await(go); return b.call(); });
        try {
            await(ready);
            go.countDown();
            return new Pair<>(left.get(TIMEOUT_SECONDS, TimeUnit.SECONDS),
                    right.get(TIMEOUT_SECONDS, TimeUnit.SECONDS));
        } finally {
            go.countDown();
            if (!left.isDone()) left.cancel(true);
            if (!right.isDone()) right.cancel(true);
        }
    }

    private static void disjointBatches(ExecutorService pool) throws Exception {
        for (int round = 0; round < ROUNDS; round++) {
            BatchSurveyStore store = new BatchSurveyStore();
            for (int n = 0; n < SEED; n++) require(store.register(survey("SEED-" + n, 1)), "seed");
            List<AcceptedSurvey> original = store.snapshot();
            Pair<Result, Result> results = race(pool,
                    () -> store.apply(List.of(insert("LEFT-1", 2), insert("LEFT-2", 3))),
                    () -> store.apply(List.of(insert("RIGHT-1", 4), insert("RIGHT-2", 5))));
            List<AcceptedSurvey> now = store.snapshot();
            require(results.first() instanceof Applied && results.second() instanceof Applied,
                    "disjoint commands should both apply");
            require(now.size() == SEED + 4,
                    "LOST_PUBLICATION round=" + round + " results=" + results
                    + " expectedSize=" + (SEED + 4) + " actualSize=" + now.size());
            int leftTotal = ((Applied) results.first()).total();
            int rightTotal = ((Applied) results.second()).total();
            require(Set.of(leftTotal, rightTotal).equals(Set.of(SEED + 2, SEED + 4)),
                    "each commit reports its own serialized total");
            require(now.subList(0, SEED).equals(original), "seed order retained");
            List<String> suffix = ids(now.subList(SEED, SEED + 4));
            require(suffix.equals(List.of("LEFT-1", "LEFT-2", "RIGHT-1", "RIGHT-2"))
                    || suffix.equals(List.of("RIGHT-1", "RIGHT-2", "LEFT-1", "LEFT-2")),
                    "complete input-order suffixes without interleaving");
            require(original.size() == SEED, "prior snapshot independent");
        }
        check(true, "64 disjoint batch races retain both complete publications and distinct commit totals");
        check(true, "seed order, batch command order and prior snapshots preserved in every race");
    }

    private static void duplicateCompetition(ExecutorService pool) throws Exception {
        for (int round = 0; round < ROUNDS; round++) {
            BatchSurveyStore store = new BatchSurveyStore();
            Pair<Result, Result> results = race(pool,
                    () -> store.apply(List.of(insert("LEFT", 1), insert("SHARED", 2))),
                    () -> store.apply(List.of(insert("RIGHT", 3), insert("SHARED", 4))));
            boolean leftWon = results.first() instanceof Applied;
            boolean rightWon = results.second() instanceof Applied;
            require(leftWon != rightWon, "exactly one competing batch must apply");
            Result won = leftWon ? results.first() : results.second();
            Result lost = leftWon ? results.second() : results.first();
            require(won.equals(new Applied(2, 0, 2)), "winner counts");
            require(lost.equals(new Rejected(1, "SHARED", Reason.ALREADY_REGISTERED)),
                    "loser exact conflict diagnostic");
            require(ids(store.snapshot()).equals(List.of(leftWon ? "LEFT" : "RIGHT", "SHARED")),
                    "losing staged prefix must not escape");
            require(store.find("SHARED").getCount() == (leftWon ? 2 : 4), "winning value retained");
        }
        check(true, "64 duplicate races have exactly one winner and typed loser at command index 1");
        check(true, "losing prefix never appears and winner retains the shared ID value");
    }

    private static void legacyCompetition(ExecutorService pool) throws Exception {
        for (int round = 0; round < ROUNDS; round++) {
            BatchSurveyStore store = new BatchSurveyStore();
            SurveyStore legacy = store;
            AcceptedSurvey original = survey("BASE", 1);
            require(legacy.register(original), "seed BASE");
            List<AcceptedSurvey> before = legacy.snapshot();
            Pair<Boolean, Result> registration = race(pool,
                    () -> legacy.register(survey("SINGLE", 2)),
                    () -> store.apply(List.of(insert("BATCH-1", 3), insert("BATCH-2", 4))));
            require(registration.first() && registration.second() instanceof Applied, "both commits accepted");
            require(store.size() == 4, "single write and batch both retained");
            List<String> order = ids(store.snapshot());
            require(order.equals(List.of("BASE", "SINGLE", "BATCH-1", "BATCH-2"))
                    || order.equals(List.of("BASE", "BATCH-1", "BATCH-2", "SINGLE")),
                    "single insertion cannot split a batch");
            Pair<Boolean, Result> update = race(pool,
                    () -> legacy.update(survey("BASE", 9)),
                    () -> store.apply(List.of(replace("BATCH-1", 8), insert("NEXT", 5))));
            require(update.first() && update.second().equals(new Applied(1, 1, 5)), "update and batch accepted");
            require(store.find("BASE").getCount() == 9 && store.find("BATCH-1").getCount() == 8,
                    "both independent replacements retained");
            require(ids(store.snapshot()).equals(java.util.stream.Stream.concat(
                    order.stream(), java.util.stream.Stream.of("NEXT")).toList()), "replacement keeps order");
            require(before.equals(List.of(original)), "old snapshot unchanged");
        }
        check(true, "64 legacy register versus batch races retain every accepted write");
        check(true, "64 legacy update versus batch races preserve both replacements and original order");
    }

    private static void snapshotReaders(ExecutorService pool) throws Exception {
        BatchSurveyStore store = new BatchSurveyStore();
        require(store.apply(List.of(insert("PAIR-A", 1), insert("PAIR-B", 1)))
                .equals(new Applied(2, 0, 2)), "initialize pair");
        List<AcceptedSurvey> before = store.snapshot();
        CountDownLatch firstCommit = new CountDownLatch(1);
        CountDownLatch firstRead = new CountDownLatch(1);
        Pair<Integer, Integer> observed = race(pool, () -> {
            for (int generation = 2; generation <= 1025; generation++) {
                require(store.apply(List.of(replace("PAIR-A", generation), replace("PAIR-B", generation)))
                        .equals(new Applied(0, 2, 2)), "paired replacement counts");
                if (generation == 2) { firstCommit.countDown(); await(firstRead); }
            }
            return 1024;
        }, () -> {
            await(firstCommit);
            require(store.snapshot().stream().allMatch(s -> s.getCount() == 2), "first committed pair");
            firstRead.countDown();
            for (int n = 0; n < 2048; n++) {
                List<AcceptedSurvey> pair = store.snapshot();
                require(ids(pair).equals(List.of("PAIR-A", "PAIR-B")), "reader sees exact order and size");
                require(pair.get(0).getCount() == pair.get(1).getCount(), "reader sees no mixed generation");
            }
            return 2048;
        });
        check(observed.equals(new Pair<>(1024, 2048)), "1,024 paired publications and 2,048 reader snapshots completed");
        check(before.stream().allMatch(s -> s.getCount() == 1), "retained snapshot still shows generation 1");
        check(store.snapshot().stream().allMatch(s -> s.getCount() == 1025), "final snapshot shows generation 1025");
        try { before.clear(); throw new AssertionError("mutable snapshot"); }
        catch (UnsupportedOperationException expected) { check(true, "retained snapshot remains unmodifiable"); }
        check(store.find("PAIR-A").getCount() == 1025 && store.size() == 2, "individual read operations remain compatible");
        check(store.apply(List.of()).equals(new Applied(0, 0, 2)), "empty batch returns committed total");
    }

    private static void applicationPort(ExecutorService pool) throws Exception {
        BatchSurveyStore store = new BatchSurveyStore();
        SurveyBatchIntake intake = new SurveyBatchIntake(new LocalSurveyBatchAdapter(store));
        Pair<SurveyBatchIntake.Outcome, SurveyBatchIntake.Outcome> results = race(pool,
                () -> intake.submit(List.of(new SurveyBatchIntake.Request(
                        SurveyBatchWritePort.Operation.INSERT, new SurveyRecord("PORT-A", 1, 10, 0, 0)))),
                () -> intake.submit(List.of(new SurveyBatchIntake.Request(
                        SurveyBatchWritePort.Operation.INSERT, new SurveyRecord("PORT-B", 2, 20, 0, 0)))));
        check(results.first() instanceof SurveyBatchIntake.Submitted a
                && a.result() instanceof SurveyBatchWritePort.Applied
                && results.second() instanceof SurveyBatchIntake.Submitted b
                && b.result() instanceof SurveyBatchWritePort.Applied, "concurrent intake through unchanged application port");
        check(Set.copyOf(ids(store.snapshot())).equals(Set.of("PORT-A", "PORT-B")) && store.size() == 2,
                "both accepted port writes present");
    }

    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        try {
            disjointBatches(pool);
            duplicateCompetition(pool);
            legacyCompetition(pool);
            snapshotReaders(pool);
            applicationPort(pool);
        } finally {
            pool.shutdownNow();
            require(pool.awaitTermination(TIMEOUT_SECONDS, TimeUnit.SECONDS), "executor terminated");
        }
        check(pool.isTerminated(), "bounded executor terminated");
        System.out.println(passed + " checks passed");
    }
}
