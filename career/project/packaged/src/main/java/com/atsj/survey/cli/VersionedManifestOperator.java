package com.atsj.survey.cli;

import com.atsj.survey.service.ManifestIntakeReceipt;
import com.atsj.survey.service.ManifestIntakeReceipt.*;
import com.atsj.survey.service.ManifestIntakeReceiptText;
import com.atsj.survey.service.ManifestIntakeComposition;
import com.atsj.survey.service.ManifestIntakeSettings;
import com.atsj.survey.service.VersionedSurveyBatchPort;
import java.io.PrintStream;
import java.nio.file.Path;
import java.util.function.Function;
import java.util.regex.Pattern;

/** Separate, process-local operator entry point; the legacy executable JAR main is unchanged. */
public final class VersionedManifestOperator {
    private static final Pattern VERSION = Pattern.compile("0|[1-9][0-9]{0,18}");
    private static final String USAGE = "usage: VersionedManifestOperator <seed-file> <expected-version> <intake-file>";
    private VersionedManifestOperator() {}

    public static void main(String[] args) {
        int status = runConfigured(args, System.out, System.err,
                System.getProperty(ManifestIntakeSettings.PROPERTY),
                System.getenv(ManifestIntakeSettings.ENVIRONMENT), ManifestIntakeComposition::local);
        if (status != 0) System.exit(status);
    }

    private record Request(Path seed, long expected, Path intake) {}

    private static Request parse(String[] args) {
        if (args.length != 3 || args[0].isBlank() || args[2].isBlank()
                || !VERSION.matcher(args[1]).matches())
            throw new IllegalArgumentException("OPERATOR_USAGE");
        long expected = Long.parseLong(args[1]); // Also rejects overflow above Long.MAX_VALUE.
        return new Request(Path.of(args[0]), expected, Path.of(args[2]));
    }

    public static int run(String[] args, PrintStream out, PrintStream err) {
        return runConfigured(args, out, err, null, null, ManifestIntakeComposition::local);
    }

    // Package scope permits deterministic adapter failure tests without a JVM exit.
    static int run(String[] args, PrintStream out, PrintStream err, VersionedSurveyBatchPort port) {
        return runConfigured(args, out, err, null, null,
                settings -> ManifestIntakeComposition.withPort(settings, port));
    }

    // Parse both startup inputs before invoking composition, opening files or writing.
    static int runConfigured(String[] args, PrintStream out, PrintStream err,
            String property, String environment,
            Function<ManifestIntakeSettings, ManifestIntakeComposition.Session> compose) {
        final Request request;
        try {
            request = parse(args);
        } catch (IllegalArgumentException invalid) {
            err.println("status=USAGE_ERROR");
            err.println(USAGE);
            return 2;
        }
        final ManifestIntakeSettings settings;
        try {
            settings = ManifestIntakeSettings.resolve(property, environment);
        } catch (IllegalArgumentException invalid) {
            err.println("status=CONFIG_ERROR code=" + ManifestIntakeSettings.INVALID);
            return 2;
        }
        var session = compose.apply(settings);
        try {
            if (Thread.interrupted()) throw new InterruptedException("OPERATOR_INTERRUPTED");
            ManifestIntakeReceipt seed = session.importFileIfVersion(request.seed(), 0);
            render("SEED", seed, session, out);
            int status = exitCode(seed);
            if (status != 0) return status; // Never attempt intake after a failed seed.
            ManifestIntakeReceipt intake = session.importFileIfVersion(request.intake(), request.expected());
            render("INTAKE", intake, session, out);
            return exitCode(intake);
        } catch (InterruptedException interrupted) {
            Thread.currentThread().interrupt();
            err.println("status=INTERRUPTED action=INSPECT_SESSION");
            return 130;
        }
    }

    private static void render(String phase, ManifestIntakeReceipt receipt,
            ManifestIntakeComposition.Session session, PrintStream out) {
        out.println("phase=" + phase + " " + ManifestIntakeReceiptText.format(receipt));
        if (receipt.publication() == Publication.UNKNOWN) return; // No inferred state or retry.
        var snapshot = session.snapshot();
        out.println("session=LOCAL phase=" + phase + " version=" + snapshot.version()
                + " total=" + snapshot.surveys().size());
    }

    static int exitCode(ManifestIntakeReceipt receipt) {
        return switch (receipt) {
            case Published ignored -> 0;
            case Empty ignored -> 0;
            case RowRejected ignored -> 3;
            case BusinessRejected ignored -> 3;
            case FileRejected ignored -> 3;
            case Stale ignored -> 4;
            case ReadFailure ignored -> 5;
            case WorkerFailure ignored -> 5;
            case WriteUncertain ignored -> 6;
        };
    }
}
