package com.atsj.survey.service;

import java.nio.file.Path;
import java.time.LocalDate;
import java.util.List;
import java.util.Locale;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class ProcessingReferenceTest {
    private static int checks;
    private static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
        checks++;
        System.out.println("PASS " + message);
    }
    private static void rejects(Class<? extends RuntimeException> type, String message, Runnable action) {
        try { action.run(); }
        catch (RuntimeException e) {
            check(type.isInstance(e) && message.equals(e.getMessage()), message);
            return;
        }
        throw new AssertionError("Expected " + message);
    }
    private static final String VALID = "PR-20261216-000042";

    private static void shape() {
        ProcessingReference ref = ProcessingReference.parse(VALID);
        check(ref.date().equals(LocalDate.of(2026, 12, 16)), "Named date group parsed");
        check(ref.sequence() == 42, "Named sequence group parsed as integer");
        check(ref.canonical().equals(VALID), "Leading zeros reproduced");
        for (String invalid : List.of("", " " + VALID, VALID + " ", "LOG: " + VALID, VALID + "extra",
                VALID + "\n", VALID + "\r\n", "pr-20261216-000042", "PR-20261216-42",
                "PR-20261216-0000042", "PR-2026-12-16-000042", "PR-２０２６１２１６-000042", "PR-20261216-٠٠٠٠٤٢")) {
            rejects(IllegalArgumentException.class, "INVALID_REFERENCE_SHAPE", () -> ProcessingReference.parse(invalid));
        }
        rejects(IllegalArgumentException.class, "MISSING_PROCESSING_REFERENCE", () -> ProcessingReference.parse(null));
    }

    private static void calendarAndBounds() {
        check(ProcessingReference.parse("PR-20240229-000001").date().equals(LocalDate.of(2024, 2, 29)), "Leap day accepted");
        for (String invalid : List.of("PR-20230229-000001", "PR-20260431-000001", "PR-20261301-000001", "PR-20260100-000001"))
            rejects(IllegalArgumentException.class, "INVALID_REFERENCE_DATE", () -> ProcessingReference.parse(invalid));
        check(ProcessingReference.parse("PR-00010101-000001").date().getYear() == 1, "Minimum year accepted");
        check(ProcessingReference.parse("PR-99991231-999999").sequence() == 999999, "Maximum supported date and sequence");
        rejects(IllegalArgumentException.class, "REFERENCE_YEAR_OUT_OF_RANGE", () -> ProcessingReference.parse("PR-00000101-000001"));
        rejects(IllegalArgumentException.class, "REFERENCE_SEQUENCE_OUT_OF_RANGE", () -> ProcessingReference.parse("PR-20261216-000000"));
        rejects(NullPointerException.class, "MISSING_REFERENCE_DATE", () -> new ProcessingReference(null, 1));
        rejects(IllegalArgumentException.class, "REFERENCE_YEAR_OUT_OF_RANGE", () -> new ProcessingReference(LocalDate.of(10000, 1, 1), 1));
        rejects(IllegalArgumentException.class, "REFERENCE_SEQUENCE_OUT_OF_RANGE", () -> new ProcessingReference(LocalDate.of(2026, 1, 1), -1));
        rejects(IllegalArgumentException.class, "REFERENCE_SEQUENCE_OUT_OF_RANGE", () -> new ProcessingReference(LocalDate.of(2026, 1, 1), 1000000));
    }

    private static void roundTrips() {
        for (String fixture : List.of(VALID, "PR-00010101-000001", "PR-99991231-999999", "PR-20240229-000010")) {
            ProcessingReference a = ProcessingReference.parse(fixture), b = ProcessingReference.parse(a.canonical());
            check(a.equals(b) && a.hashCode() == b.hashCode() && fixture.equals(b.canonical()), "Round trip " + fixture);
        }
        Locale original = Locale.getDefault(Locale.Category.FORMAT);
        try {
            Locale.setDefault(Locale.Category.FORMAT, Locale.forLanguageTag("ar-EG"));
            check(String.format("%06d", 42).equals("٠٠٠٠٤٢"), "Fixture confirms Arabic locale changes numeric formatting");
            check(ProcessingReference.parse(VALID).canonical().equals(VALID), "Canonical reference uses ASCII regardless of ambient locale");
        } finally {
            Locale.setDefault(Locale.Category.FORMAT, original);
        }
    }

    private static void manifestDraft() throws Exception {
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        var before = registry.snapshot();
        ProcessingRequestDraft draft = ProcessingRequestDraft.prepare(registry, "SUR-తెలుగు", VALID);
        check(draft.survey().id().equals("SUR-తెలుగు"), "Existing Unicode survey ID preserved");
        check(draft.survey().images() == 4 && draft.survey().bytes() == 40, "Draft uses accepted snapshot metadata");
        check(draft.reference().canonical().equals(VALID), "Separate structured reference");
        rejects(IllegalArgumentException.class, "UNKNOWN_SURVEY_ID", () -> ProcessingRequestDraft.prepare(registry, "sur-1601", VALID));
        rejects(IllegalArgumentException.class, "UNKNOWN_SURVEY_ID", () -> ProcessingRequestDraft.prepare(registry, "SUR-BAD", VALID));
        rejects(IllegalArgumentException.class, "INVALID_REFERENCE_SHAPE", () -> ProcessingRequestDraft.prepare(registry, "SUR-1601", "LOG: " + VALID));
        rejects(IllegalArgumentException.class, "INVALID_ID", () -> ProcessingRequestDraft.prepare(registry, " ", VALID));
        rejects(NullPointerException.class, "MISSING_SURVEY_STORE", () -> ProcessingRequestDraft.prepare(null, "SUR-1601", VALID));
        rejects(NullPointerException.class, "MISSING_DRAFT_REFERENCE", () -> new ProcessingRequestDraft(null, draft.survey()));
        rejects(NullPointerException.class, "MISSING_DRAFT_SURVEY", () -> new ProcessingRequestDraft(draft.reference(), null));
        check(before.equals(registry.snapshot()), "All draft attempts leave registry unchanged");
        AcceptedSurvey replacement = AcceptedSurvey.from(new SurveyRecord("SUR-తెలుగు", 8, 80, -90, 180));
        check(registry.update(replacement), "Explicit later update succeeds");
        check(draft.survey().images() == 4 && draft.survey().bytes() == 40, "Existing immutable draft unaffected by later registry update");
        check(ProcessingRequestDraft.prepare(registry, "SUR-తెలుగు", VALID).survey().images() == 8, "New draft sees updated metadata");
    }

    public static void main(String[] args) throws Exception {
        shape();
        calendarAndBounds();
        roundTrips();
        manifestDraft();
        System.out.println(checks + " checks passed");
    }
}
