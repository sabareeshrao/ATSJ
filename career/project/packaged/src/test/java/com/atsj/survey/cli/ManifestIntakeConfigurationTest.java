package com.atsj.survey.cli;

import com.atsj.survey.service.BatchSurveyStore;
import com.atsj.survey.service.LocalSurveyBatchAdapter;
import com.atsj.survey.service.ManifestIntakeComposition;
import com.atsj.survey.service.ManifestIntakeReceipt.*;
import com.atsj.survey.service.ManifestIntakeSettings;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Objects;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;
import java.util.function.Function;

public final class ManifestIntakeConfigurationTest {
    private static int passed;
    private static void check(boolean actual, String name) {
        if (!actual) throw new AssertionError(name);
        passed++;
        System.out.println("PASS " + name);
    }
    private static void rejected(Runnable call, String name) {
        try {
            call.run();
            throw new AssertionError("accepted " + name);
        } catch (IllegalArgumentException ex) {
            check(ManifestIntakeSettings.INVALID.equals(ex.getMessage()), name);
        }
    }

    private static void settings() {
        check(ManifestIntakeSettings.resolve(null, null).workers() == 2, "absence preserves Day 65 default of two");
        for (int n = 1; n <= 4; n++) {
            var expected = new ManifestIntakeSettings(n);
            String text = Integer.toString(n);
            check(expected.equals(ManifestIntakeSettings.resolve(text, null))
                    && expected.equals(ManifestIntakeSettings.resolve(null, text)), "both sources accept worker count " + n);
        }
        check(ManifestIntakeSettings.resolve("3", "4").workers() == 3, "property overrides valid environment");
        check(ManifestIntakeSettings.resolve("4", "bad").workers() == 4, "unselected environment does not block property");
        for (String malformed : List.of("", " ", "0", "5", "-1", "+2", "02", "2 ", "2\n", "٢", "2147483648")) {
            rejected(() -> ManifestIntakeSettings.resolve(malformed, "2"), "invalid property never falls back: " + malformed.replace("\n", "\\n"));
            rejected(() -> ManifestIntakeSettings.resolve(null, malformed), "invalid environment never falls back: " + malformed.replace("\n", "\\n"));
        }
        rejected(() -> new ManifestIntakeSettings(0), "direct construction enforces minimum");
        rejected(() -> new ManifestIntakeSettings(5), "direct construction enforces maximum");
        check(new ManifestIntakeSettings(2).equals(ManifestIntakeSettings.defaults()), "record value semantics");
    }

    private static void put(Path file, String row) throws IOException {
        Files.writeString(file, "id\tcount\tbytes\tlatitude\tlongitude\n" + row + "\t2\t100\t30\t-97\n");
    }
    private static void sessionCases(Path seed, Path intake) throws Exception {
        var retained = ManifestIntakeComposition.local(ManifestIntakeSettings.defaults());
        check(retained.snapshot().version() == 0 && retained.snapshot().surveys().isEmpty(), "new local session starts empty");
        var seedResult = retained.importFileIfVersion(seed, 0);
        check(seedResult instanceof Published p && p.observedVersion().orElseThrow() == 1,
                "seed uses the session-owned store");
        var other = ManifestIntakeComposition.local(new ManifestIntakeSettings(4));
        check(other.snapshot().version() == 0 && other.snapshot().surveys().isEmpty(), "second local session is independent");
        check(retained.importFileIfVersion(intake, 1) instanceof Published
                && retained.snapshot().version() == 2 && retained.snapshot().surveys().size() == 2,
                "same session maintains coherent version and survey state");
        var store = new BatchSurveyStore();
        var port = new LocalSurveyBatchAdapter(store);
        var supplied = ManifestIntakeComposition.withPort(new ManifestIntakeSettings(1), port);
        check(supplied.settings().workers() == 1 && supplied.importFileIfVersion(seed, 0) instanceof Published
                && store.size() == 1, "explicit supplied port remains owned by caller");
        var shared = ManifestIntakeComposition.withPort(new ManifestIntakeSettings(3), port);
        check(shared.snapshot().version() == 1 && shared.snapshot().surveys().size() == 1,
                "only explicitly sharing a port shares state");
        for (int n = 1; n <= 4; n++) {
            var configured = ManifestIntakeComposition.local(new ManifestIntakeSettings(n));
            check(configured.settings().workers() == n
                    && configured.importFileIfVersion(seed, 0) instanceof Published
                    && configured.importFileIfVersion(intake, 1) instanceof Published
                    && configured.snapshot().surveys().stream().map(s -> s.getId()).toList().equals(List.of("SUR-A", "SUR-B")),
                    "configured composition preserves ordered result for workers=" + n);
        }
        try {
            ManifestIntakeComposition.withPort(ManifestIntakeSettings.defaults(), null);
            throw new AssertionError("null port accepted");
        } catch (NullPointerException ex) {
            check(Objects.equals("port", ex.getMessage()), "composition rejects missing port");
        }
    }

    private record Run(int code, String out, String err) {}
    private static Run run(String[] args, String property, String env,
            Function<ManifestIntakeSettings, ManifestIntakeComposition.Session> compose) {
        var stdout = new ByteArrayOutputStream();
        var stderr = new ByteArrayOutputStream();
        try (var out = new PrintStream(stdout, true, StandardCharsets.UTF_8);
             var err = new PrintStream(stderr, true, StandardCharsets.UTF_8)) {
            int code = VersionedManifestOperator.runConfigured(args, out, err, property, env, compose);
            return new Run(code, stdout.toString(StandardCharsets.UTF_8), stderr.toString(StandardCharsets.UTF_8));
        }
    }
    private static void operatorCases(Path seed, Path intake) {
        var created = new AtomicInteger();
        var selected = new AtomicReference<ManifestIntakeSettings>();
        var store = new BatchSurveyStore();
        Function<ManifestIntakeSettings, ManifestIntakeComposition.Session> compose = settings -> {
            created.incrementAndGet();
            selected.set(settings);
            return ManifestIntakeComposition.withPort(settings, new LocalSurveyBatchAdapter(store));
        };
        String[] args = {seed.toString(), "1", intake.toString()};
        var invalid = run(args, "0", "2", compose);
        check(invalid.code() == 2 && invalid.out().isEmpty()
                && invalid.err().equals("status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS\n"),
                "configuration failure returns exact stable error without echoing supplied text");
        check(created.get() == 0 && store.size() == 0, "invalid configuration never invokes composition or writes");
        var absent = run(new String[]{seed.resolveSibling("absent.tsv").toString(), "1", intake.toString()}, null, "bad", compose);
        check(absent.code() == 2 && absent.out().isEmpty() && created.get() == 0,
                "invalid configuration wins before attempted absent-file read");
        var usage = run(new String[]{"missing"}, "bad", "bad", compose);
        check(usage.code() == 2 && usage.err().startsWith("status=USAGE_ERROR\n") && created.get() == 0,
                "usage validation precedes configuration resolution");
        var valid = run(args, "4", "bad", compose);
        check(valid.code() == 0 && valid.err().isEmpty() && created.get() == 1 && selected.get().workers() == 4,
                "valid property reaches composition exactly once");
        check(valid.out().endsWith("session=LOCAL phase=INTAKE version=2 total=2\n")
                && store.size() == 2, "configured CLI keeps receipt and state semantics");
        try {
            run(args, "1", null, settings -> { throw new IllegalStateException("BROKEN_COMPOSITION"); });
            throw new AssertionError("composition failure swallowed");
        } catch (IllegalStateException ex) {
            check(ex.getMessage().equals("BROKEN_COMPOSITION"), "programming failure is not misclassified as config error");
        }
    }

    public static void main(String[] args) throws Exception {
        settings();
        Path dir = Files.createTempDirectory("atsj-config-test");
        Path seed = dir.resolve("seed.tsv"), intake = dir.resolve("intake.tsv");
        try {
            put(seed, "SUR-A");
            put(intake, "SUR-B");
            sessionCases(seed, intake);
            operatorCases(seed, intake);
        } finally {
            Files.deleteIfExists(seed);
            Files.deleteIfExists(intake);
            Files.delete(dir);
        }
        System.out.println(passed + " checks passed");
    }
}
