package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class SurveyInventoryTextReportTest {
    private static int checks;
    private static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
        checks++;
        System.out.println("PASS " + message);
    }
    private static void rejects(Class<? extends RuntimeException> type, String message, Runnable action) {
        try { action.run(); }
        catch (RuntimeException e) {
            check(type.isInstance(e) && (message == null || message.equals(e.getMessage())),
                    message == null ? type.getSimpleName() : message);
            return;
        }
        throw new AssertionError("Expected " + type.getSimpleName() + ": " + message);
    }
    private static AcceptedSurvey survey(String id, int images, long bytes) {
        return AcceptedSurvey.from(new SurveyRecord(id, images, bytes, 0, 0));
    }
    private static String renderId(String id) {
        return SurveyInventoryTextReport.render(List.of(survey(id, 1, 10)), s -> true);
    }
    private static final String EMPTY = "INVENTORY REPORT\nTOTAL surveys=0 images=0 bytes=0\n";

    private static void layoutAndIndependence() {
        var a = survey("A", 1, 10);
        var b = survey("B", 2, 20);
        String first = SurveyInventoryTextReport.render(List.of(a), s -> true);
        String second = SurveyInventoryTextReport.render(List.of(b), s -> true);
        check(first.equals("INVENTORY REPORT\nrow id=\"A\" images=1 bytes=10\nTOTAL surveys=1 images=1 bytes=10\n"), "Exact first report layout");
        check(second.equals("INVENTORY REPORT\nrow id=\"B\" images=2 bytes=20\nTOTAL surveys=1 images=2 bytes=20\n"), "Second report independent");
        check(!second.contains("id=\"A\""), "No previous report rows");
        check(first.contains("id=\"A\"") && !first.contains("id=\"B\""), "Earlier returned String unchanged");
        check(SurveyInventoryTextReport.render(List.of(), s -> true).equals(EMPTY), "Empty report exact layout");
        check(SurveyInventoryTextReport.render(List.of(a), s -> false).equals(EMPTY), "Reject-all report exact layout");
        String ordered = SurveyInventoryTextReport.render(List.of(b, a, b), s -> true);
        check(ordered.lines().toList().get(1).contains("id=\"B\"") && ordered.lines().toList().get(2).contains("id=\"A\""), "Encounter order preserved");
        check(ordered.lines().filter(l -> l.contains("id=\"B\"")).count() == 2, "Duplicate occurrences retained");
        check(ordered.endsWith("TOTAL surveys=3 images=5 bytes=50\n"), "Duplicate occurrences included in total");
        check(ordered.endsWith("\n") && !ordered.contains("\r"), "Canonical LF line endings");
    }

    private static void escapedIdentifiers() {
        String actual = renderId("A\\B\"C\r\n\tD");
        check(actual.contains("id=\"A\\\\B\\\"C\\r\\n\\tD\" images=1 bytes=10"), "Backslash quote and whitespace escapes");
        check(actual.lines().count() == 3, "Escaped whitespace does not add physical lines");
        check(!actual.contains("\r") && !actual.contains("\t"), "No raw CR or tab in report");
        String controls = renderId("A" + (char) 27 + (char) 0 + (char) 127 + (char) 0x85 + "\u2028\u2029\u202eZ");
        check(controls.contains("A\\u{1B}\\u{0}\\u{7F}\\u{85}\\u{2028}\\u{2029}\\u{202E}Z"), "ISO and Unicode control escapes");
        check(controls.codePoints().noneMatch(c -> c != '\n' && Character.isISOControl(c)), "No embedded ISO controls");
        check(controls.lines().count() == 3, "Control-containing ID remains one row");
        String unmatched = renderId("A" + (char) 0xD800 + "B");
        check(unmatched.contains("A\\u{D800}B"), "Unpaired surrogate escaped");
        check(renderId("SUR-తెలుగు-😀").contains("id=\"SUR-తెలుగు-😀\""), "Telugu and supplementary Unicode preserved");
        check(renderId("A\\nB").contains("A\\\\nB"), "Literal backslash-n distinguished from newline");
        String forged = renderId("SUR-A\nTOTAL surveys=999 images=999 bytes=999");
        check(forged.lines().filter(l -> l.startsWith("TOTAL ")).count() == 1, "Identifier cannot create an extra TOTAL line");
        check(forged.endsWith("TOTAL surveys=1 images=1 bytes=10\n"), "Actual total unaffected by escaped identifier");
    }

    private static void filteringAndOwnership() {
        var a = survey("A", 1, 10);
        var b = survey("B", 2, 20);
        List<AcceptedSurvey> input = new ArrayList<>(List.of(a, b, b));
        AtomicInteger calls = new AtomicInteger();
        String result = SurveyInventoryTextReport.render(input, s -> { calls.incrementAndGet(); return s.getCount() >= 2; });
        check(calls.get() == 3, "Predicate evaluated once per occurrence");
        check(!result.contains("id=\"A\""), "Excluded row absent");
        check(result.endsWith("TOTAL surveys=2 images=4 bytes=40\n"), "Filtered total exact");
        check(input.equals(List.of(a, b, b)), "Input list unchanged");
        input.clear();
        check(result.endsWith("TOTAL surveys=2 images=4 bytes=40\n"), "Returned report independent of later source mutation");
        rejects(IllegalArgumentException.class, "MISSING_TEXT_SOURCE", () -> SurveyInventoryTextReport.render(null, s -> true));
        rejects(IllegalArgumentException.class, "MISSING_TEXT_RULE", () -> SurveyInventoryTextReport.render(List.of(a), null));
        calls.set(0);
        rejects(NullPointerException.class, null, () -> SurveyInventoryTextReport.render(Arrays.asList(a, null), s -> { calls.incrementAndGet(); return true; }));
        check(calls.get() == 0, "Null entry rejected before predicate runs");
        rejects(IllegalStateException.class, "RULE_FAILED", () -> SurveyInventoryTextReport.render(List.of(a), s -> { throw new IllegalStateException("RULE_FAILED"); }));
        check(SurveyInventoryTextReport.render(List.of(b), s -> true).endsWith("TOTAL surveys=1 images=2 bytes=20\n"), "Later report unaffected by prior failed render");
    }

    private static void manifestIntegration() throws Exception {
        SurveyRegistry ordinary = new SurveyRegistry();
        new ManifestImporter(ordinary).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        var before = ordinary.snapshot();
        String all = SurveyInventoryTextReport.render(before, s -> true);
        check(all.lines().count() == 6, "Four accepted rows plus header and footer");
        check(all.contains("SUR-తెలుగు"), "Imported Unicode ID retained");
        check(all.endsWith("TOTAL surveys=4 images=37 bytes=370\n"), "Ordinary manifest totals");
        String filtered = SurveyInventoryTextReport.render(before, SurveyFilters.minImages(5));
        check(filtered.endsWith("TOTAL surveys=2 images=30 bytes=300\n"), "Filtered manifest totals");
        check(filtered.lines().count() == 4, "Filtered report exact physical lines");
        check(before.equals(ordinary.snapshot()), "Ordinary registry unchanged");

        SurveyRegistry big = new SurveyRegistry();
        new ManifestImporter(big).importFile(Path.of("packaged/fixtures/manifest/large-totals.tsv"));
        var bigBefore = big.snapshot();
        String huge = SurveyInventoryTextReport.render(bigBefore, s -> true);
        check(huge.contains("bytes=9223372036854775807"), "Maximum row byte values rendered exactly");
        check(huge.endsWith("TOTAL surveys=2 images=4294967294 bytes=18446744073709551614\n"), "BigInteger footer unabridged");
        check(bigBefore.equals(big.snapshot()), "Boundary metadata registry unchanged");
    }

    public static void main(String[] args) throws Exception {
        layoutAndIndependence();
        escapedIdentifiers();
        filteringAndOwnership();
        manifestIntegration();
        System.out.println(checks + " checks passed");
    }
}
