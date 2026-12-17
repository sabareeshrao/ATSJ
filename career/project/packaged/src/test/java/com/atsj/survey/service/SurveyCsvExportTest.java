package com.atsj.survey.service;

import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class SurveyCsvExportTest {
    private static int checks;
    private static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
        checks++;
        System.out.println("PASS " + message);
    }
    private static void rejects(Class<? extends RuntimeException> type, String reason, Runnable action) {
        try { action.run(); }
        catch (RuntimeException e) {
            check(type.isInstance(e) && (reason == null || reason.equals(e.getMessage())),
                    reason == null ? type.getSimpleName() : reason);
            return;
        }
        throw new AssertionError("Expected " + type.getSimpleName() + ": " + reason);
    }
    private static AcceptedSurvey survey(String id, int images, long bytes) {
        return AcceptedSurvey.from(new SurveyRecord(id, images, bytes, 0, 0));
    }
    private static final String HEADER = "id,images,bytes\r\n";

    private static void schemaAndOrder() {
        var a = survey("A", 1, 10);
        var b = survey("B", 2, 20);
        check(SurveyCsvExport.render(List.of(), s -> true).equals(HEADER), "Header-only empty CSV");
        check(SurveyCsvExport.render(List.of(a), s -> false).equals(HEADER), "Header-only reject-all CSV");
        check(SurveyCsvExport.render(List.of(a), s -> true).equals(HEADER + "\"A\",1,10\r\n"), "Canonical single record");
        String ordered = SurveyCsvExport.render(List.of(b, a, b), s -> true);
        check(ordered.equals(HEADER + "\"B\",2,20\r\n\"A\",1,10\r\n\"B\",2,20\r\n"), "Encounter order and duplicate rows");
        check(ordered.endsWith("\r\n"), "Final CRLF");
        check(!ordered.contains("TOTAL"), "No incompatible summary footer");
        check(SurveyCsvExport.render(List.of(survey("Z", 1, 0)), s -> true).endsWith("\"Z\",1,0\r\n"), "Zero bytes rendered");
        check(SurveyCsvExport.render(List.of(survey("MAX", Integer.MAX_VALUE, Long.MAX_VALUE)), s -> true).endsWith("\"MAX\",2147483647,9223372036854775807\r\n"), "Maximum values exact decimal text");
    }

    private static void quotingAndEncoding() {
        check(SurveyCsvExport.quotedId("A,B").equals("\"A,B\""), "Comma preserved inside quotes");
        check(SurveyCsvExport.quotedId("A\"B").equals("\"A\"\"B\""), "Embedded quote doubled");
        check(SurveyCsvExport.quotedId("A\nB").equals("\"A\nB\""), "Literal LF preserved");
        check(SurveyCsvExport.quotedId("A\rB").equals("\"A\rB\""), "Literal CR preserved");
        check(SurveyCsvExport.quotedId("A\r\nB").equals("\"A\r\nB\""), "Literal CRLF preserved");
        check(SurveyCsvExport.quotedId("A\tB").equals("\"A\tB\""), "Tab preserved in quoted field");
        check(SurveyCsvExport.quotedId(" A\\B ").equals("\" A\\B \""), "Spaces and literal backslash preserved");
        String unicode = "SUR-తెలుగు-😀";
        check(SurveyCsvExport.quotedId(unicode).equals("\"" + unicode + "\""), "Telugu and supplementary character preserved");
        String text = SurveyCsvExport.render(List.of(survey(unicode, 1, 1)), s -> true);
        check(new String(text.getBytes(StandardCharsets.UTF_8), StandardCharsets.UTF_8).equals(text), "Exact UTF-8 round trip");
        check(SurveyCsvExport.quotedId("=1+1").equals("\"=1+1\""), "Machine data preserved; not spreadsheet sanitization");
        rejects(IllegalArgumentException.class, "CSV_UNSUPPORTED_ID_CODE_POINT", () -> SurveyCsvExport.quotedId("A" + (char) 0xD800 + "B"));
        rejects(IllegalArgumentException.class, "CSV_UNSUPPORTED_ID_CODE_POINT", () -> SurveyCsvExport.quotedId("A" + (char) 0 + "B"));
        rejects(IllegalArgumentException.class, "CSV_UNSUPPORTED_ID_CODE_POINT", () -> SurveyCsvExport.quotedId("A" + (char) 27 + "B"));
        rejects(IllegalArgumentException.class, "CSV_UNSUPPORTED_ID_CODE_POINT", () -> SurveyCsvExport.quotedId("A" + (char) 127 + "B"));
    }

    private static void filteringAndOwnership() {
        var a = survey("A", 1, 10);
        var b = survey("B", 2, 20);
        List<AcceptedSurvey> input = new ArrayList<>(List.of(a, b, b));
        AtomicInteger calls = new AtomicInteger();
        String result = SurveyCsvExport.render(input, s -> { calls.incrementAndGet(); return s.getCount() > 1; });
        check(calls.get() == 3, "Predicate once per occurrence");
        check(result.equals(HEADER + "\"B\",2,20\r\n\"B\",2,20\r\n"), "Filtered duplicate rows");
        check(input.equals(List.of(a, b, b)), "Input list unchanged");
        input.clear();
        check(result.endsWith("\"B\",2,20\r\n"), "Earlier result independent of list mutation");
        rejects(IllegalArgumentException.class, "MISSING_CSV_SOURCE", () -> SurveyCsvExport.render(null, s -> true));
        rejects(IllegalArgumentException.class, "MISSING_CSV_RULE", () -> SurveyCsvExport.render(List.of(a), null));
        calls.set(0);
        rejects(NullPointerException.class, null, () -> SurveyCsvExport.render(Arrays.asList(a, null), s -> { calls.incrementAndGet(); return true; }));
        check(calls.get() == 0, "Null input rejected before predicate");
        rejects(IllegalStateException.class, "RULE_FAILED", () -> SurveyCsvExport.render(List.of(a), s -> { throw new IllegalStateException("RULE_FAILED"); }));
        var bad = survey("BAD" + (char) 0, 1, 0);
        rejects(IllegalArgumentException.class, "CSV_UNSUPPORTED_ID_CODE_POINT", () -> SurveyCsvExport.render(List.of(a, bad), s -> true));
        check(SurveyCsvExport.render(List.of(bad), s -> false).equals(HEADER), "Excluded unsupported ID not serialized");
        check(SurveyCsvExport.render(List.of(b), s -> true).equals(HEADER + "\"B\",2,20\r\n"), "Later export independent of failure");
    }

    private static void manifestIntegration() throws Exception {
        SurveyRegistry ordinary = new SurveyRegistry();
        new ManifestImporter(ordinary).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        var before = ordinary.snapshot();
        String all = SurveyCsvExport.render(before, s -> true);
        check(all.equals(HEADER + "\"SUR-1602\",10,100\r\n\"SUR-1601\",20,200\r\n\"SUR-1603\",3,30\r\n\"SUR-తెలుగు\",4,40\r\n"), "Ordinary accepted manifest exact CSV");
        check(SurveyCsvExport.render(before, SurveyFilters.minImages(5)).equals(HEADER + "\"SUR-1602\",10,100\r\n\"SUR-1601\",20,200\r\n"), "Selected manifest exact CSV");
        check(before.equals(ordinary.snapshot()), "Ordinary registry unchanged");
        SurveyRegistry big = new SurveyRegistry();
        new ManifestImporter(big).importFile(Path.of("packaged/fixtures/manifest/large-totals.tsv"));
        var bigBefore = big.snapshot();
        String huge = SurveyCsvExport.render(bigBefore, s -> true);
        check(huge.equals(HEADER + "\"SUR-LARGE-A\",2147483647,9223372036854775807\r\n\"SUR-LARGE-B\",2147483647,9223372036854775807\r\n"), "Boundary metadata exact rows");
        check(bigBefore.equals(big.snapshot()), "Boundary registry unchanged");
    }

    public static void main(String[] args) throws Exception {
        schemaAndOrder();
        quotingAndEncoding();
        filteringAndOwnership();
        manifestIntegration();
        System.out.println(checks + " checks passed");
    }
}
