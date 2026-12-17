package com.atsj.survey.cli;

import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.BatchSurveyStore;
import com.atsj.survey.service.LocalSurveyBatchAdapter;
import com.atsj.survey.service.ManifestIntakeReceipt.*;
import com.atsj.survey.service.VersionedSurveyBatchPort;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.concurrent.ExecutionException;

public final class VersionedManifestOperatorTest {
    private static int passed;
    private record Run(int status, String out, String err) {}
    private static void check(boolean ok, String label) {
        if (!ok) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }
    private static Run run(VersionedSurveyBatchPort port, String... args) {
        var stdout = new ByteArrayOutputStream();
        var stderr = new ByteArrayOutputStream();
        try (var out = new PrintStream(stdout, true, StandardCharsets.UTF_8);
             var err = new PrintStream(stderr, true, StandardCharsets.UTF_8)) {
            int status = VersionedManifestOperator.run(args, out, err, port);
            return new Run(status, stdout.toString(StandardCharsets.UTF_8), stderr.toString(StandardCharsets.UTF_8));
        }
    }
    private static String row(String id, int count) { return id + "\t" + count + "\t100\t30\t-97"; }
    private static void put(Path file, String... rows) throws IOException {
        Files.writeString(file, "id\tcount\tbytes\tlatitude\tlongitude" + "\n" + String.join("\n", rows));
    }
    private static Run fresh(Path seed, String version, Path intake) {
        return run(new LocalSurveyBatchAdapter(new BatchSurveyStore()), seed.toString(), version, intake.toString());
    }
    private static void localCases(Path seed, Path input) throws Exception {
        put(seed, row("SUR-A", 2));
        put(input, row("SUR-B", 3), row("SUR-C", 4));
        var success = fresh(seed, "1", input);
        check(success.status() == 0 && success.err().isEmpty(), "applied returns 0 and no stderr");
        check(success.out().equals("""
                phase=SEED status=APPLIED publication=COMMITTED committedInserts=1 registryTotal=1 version=1
                session=LOCAL phase=SEED version=1 total=1
                phase=INTAKE status=APPLIED publication=COMMITTED committedInserts=2 registryTotal=3 version=2
                session=LOCAL phase=INTAKE version=2 total=3
                """), "exact same-session applied receipts and coherent state");
        var stale = fresh(seed, "0", input);
        check(stale.status() == 4 && stale.out().contains("expectedVersion=0 actualVersion=1 action=REFRESH_AND_DECIDE")
                && stale.out().endsWith("session=LOCAL phase=INTAKE version=1 total=1\n"), "stale exits 4 without publication");
        put(input);
        var empty = fresh(seed, "1", input);
        check(empty.status() == 0 && empty.out().contains("phase=INTAKE status=EMPTY publication=NO_PUBLICATION committedInserts=0 registryTotal=1 version=1")
                && empty.out().endsWith("session=LOCAL phase=INTAKE version=1 total=1\n"), "matched empty returns 0 without advancing token");
        check(fresh(seed, "0", input).status() == 4, "empty conditional file still checks stale token");
        put(input, row("SUR-B", 1), row("SUR-A", 1));
        var rejected = fresh(seed, "1", input);
        check(rejected.status() == 3 && rejected.out().contains("line=3 reason=ALREADY_REGISTERED")
                && rejected.out().endsWith("session=LOCAL phase=INTAKE version=1 total=1\n"), "late duplicate rejects all rows");
        put(input, row("SUR-B", 1), row("SUR-BAD", 0));
        var rowBad = fresh(seed, "0", input);
        check(rowBad.status() == 3 && rowBad.out().contains("status=ROW_REJECTED")
                && rowBad.out().contains("line=3 code=\"INVALID_COUNT\""), "invalid physical row precedes stale");
        Files.writeString(input, "not a header\n");
        check(fresh(seed, "1", input).status() == 3, "file rejection returns 3");
        Files.delete(input);
        var missing = fresh(seed, "1", input);
        check(missing.status() == 5 && missing.out().contains("phase=INTAKE status=READ_FAILURE")
                && missing.out().endsWith("session=LOCAL phase=INTAKE version=1 total=1\n"), "read failure returns 5; seed remains local");
        Files.writeString(seed, "bad header\n");
        var seedBad = fresh(seed, "1", input);
        check(seedBad.status() == 3 && !seedBad.out().contains("phase=INTAKE"), "failed seed short-circuits intake");
        put(seed);
        put(input, row("SUR-B", 1));
        var emptySeed = fresh(seed, "0", input);
        check(emptySeed.status() == 0 && emptySeed.out().contains("phase=SEED status=EMPTY")
                && emptySeed.out().endsWith("session=LOCAL phase=INTAKE version=1 total=1\n"), "empty seed leaves initial version zero");
        check(fresh(seed, "9223372036854775807", input).status() == 4, "maximum signed long accepted as token");
    }
    private static void usageAndInterruption(Path seed, Path input) {
        var store = new BatchSurveyStore();
        var port = new LocalSurveyBatchAdapter(store);
        for (String bad : List.of("-1", "+1", "01", " 1", "1.0", "9223372036854775808", "")) {
            var result = run(port, seed.toString(), bad, input.toString());
            check(result.status() == 2 && result.out().isEmpty() && result.err().startsWith("status=USAGE_ERROR\n"),
                    "invalid version rejected before seed: [" + bad + "]");
        }
        check(run(port, seed.toString()).status() == 2, "wrong arity returns usage");
        check(run(port, seed.toString(), "0", "bad\0path").status() == 2, "invalid path rejected before seed");
        check(store.size() == 0, "usage failures never publish");
        Thread.currentThread().interrupt();
        try {
            var result = run(port, seed.toString(), "0", input.toString());
            check(result.status() == 130 && Thread.currentThread().isInterrupted()
                    && result.out().isEmpty() && store.size() == 0, "interruption retains flag and exits 130 without publishing");
        } finally {
            Thread.interrupted();
        }
    }
    private static void uncertainAndInfrastructure(Path seed, Path input) throws Exception {
        put(seed, row("SUR-A", 2));
        put(input, row("SUR-B", 1));
        var store = new BatchSurveyStore();
        var real = new LocalSurveyBatchAdapter(store);
        int[] calls = {0};
        VersionedSurveyBatchPort lost = new VersionedSurveyBatchPort() {
            public Result submit(List<Change> changes) { throw new AssertionError("unconditional write"); }
            public VersionedSnapshot versionedSnapshot() { return real.versionedSnapshot(); }
            public ConditionalResult submitIfVersion(long expected, List<Change> changes) throws WriteFailure {
                calls[0]++;
                var result = real.submitIfVersion(expected, changes);
                if (calls[0] == 2) throw new WriteFailure("ACK_LOST", new IOException("lost acknowledgement"));
                return result;
            }
        };
        var unknown = run(lost, seed.toString(), "1", input.toString());
        check(unknown.status() == 6 && unknown.out().contains("phase=INTAKE status=WRITE_UNCERTAIN publication=UNKNOWN committedInserts=UNKNOWN registryTotal=UNKNOWN")
                && !unknown.out().contains("session=LOCAL phase=INTAKE"), "uncertain exit 6 suppresses inferred state");
        check(calls[0] == 2 && store.size() == 2 && store.versionedSnapshot().version() == 2,
                "lost acknowledgement after real commit is never retried");
        check(VersionedManifestOperator.exitCode(new WorkerFailure(new ExecutionException(new IOException()))) == 5,
                "worker failure maps to infrastructure exit 5");
        check(VersionedManifestOperator.exitCode(new FileRejected(new SurveyInputException("BAD"))) == 3,
                "file rejection maps to validation exit 3");
    }
    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("atsj-operator-test");
        Path seed = dir.resolve("seed.tsv"), input = dir.resolve("input.tsv");
        try {
            localCases(seed, input);
            usageAndInterruption(seed, input);
            uncertainAndInfrastructure(seed, input);
        } finally {
            Files.deleteIfExists(seed);
            Files.deleteIfExists(input);
            Files.delete(dir);
        }
        System.out.println(passed + " checks passed");
    }
}
