package com.atsj.survey.service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class SurveyMapReviewTest {
    private static int passed;

    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        passed++;
        System.out.println("PASS " + label);
    }

    private static AcceptedSurvey survey(String id, int count) {
        return AcceptedSurvey.from(new SurveyRecord(id, count, count * 10L, 0, 0));
    }

    private static void fails(Class<? extends RuntimeException> type, Runnable task, String label) {
        try {
            task.run();
            throw new AssertionError("Expected " + type.getSimpleName());
        } catch (RuntimeException e) {
            check(type.isInstance(e), label);
        }
    }

    private static void index() {
        AcceptedSurvey b = survey("B", 8), a = survey("A", 2);
        List<AcceptedSurvey> source = new ArrayList<>(List.of(b, a));
        Map<String, AcceptedSurvey> index = SurveyMapReview.byId(source);
        check(List.copyOf(index.keySet()).equals(List.of("B", "A")), "index preserves encountered keys");
        check(index.get("B") == b, "index retains original immutable value");
        check(index.get("b") == null, "identifier lookup is exact");
        check(index.get("missing") == null, "absent ID");
        check(SurveyMapReview.byId(List.of()).isEmpty(), "empty index");
        fails(UnsupportedOperationException.class, () -> index.put("C", a), "index immutable");
        check(source.equals(List.of(b, a)), "index leaves source unchanged");
        source.clear();
        check(index.size() == 2, "index owns its mapping snapshot");
        fails(IllegalArgumentException.class, () -> SurveyMapReview.byId(List.of(a, a)), "identical duplicate rejected");
        try {
            SurveyMapReview.byId(List.of(a, survey("A", 7)));
            throw new AssertionError("Expected duplicate rejection");
        } catch (IllegalArgumentException e) {
            check(e.getMessage().equals("DUPLICATE_MAP_ID: A"), "conflicting duplicate diagnostic");
        }
    }

    private static void representatives() {
        AcceptedSurvey a = survey("A", 2), b = survey("B", 8), c = survey("C", 8);
        AcceptedSurvey d = survey("D", 10), e = survey("E", 20);
        List<AcceptedSurvey> source = new ArrayList<>(List.of(e, a, b, c, d));
        Map<SurveyImageBand, AcceptedSurvey> selected = SurveyMapReview.representativeByBand(source);
        check(List.copyOf(selected.keySet()).equals(List.of(SurveyImageBand.SMALL, SurveyImageBand.MEDIUM, SurveyImageBand.LARGE)), "representatives use enum order");
        check(selected.get(SurveyImageBand.SMALL) == b, "larger count wins, first tie retained");
        check(SurveyMapReview.representativeByBand(List.of(c, b)).get(SurveyImageBand.SMALL) == c, "reverse tie retains new first");
        check(SurveyMapReview.representativeByBand(List.of(b, a)).get(SurveyImageBand.SMALL) == b, "smaller later candidate cannot replace winner");
        check(selected.get(SurveyImageBand.MEDIUM) == d && selected.get(SurveyImageBand.LARGE) == e, "other bands unaffected");
        check(SurveyMapReview.representativeByBand(List.of(a)).size() == 1, "absent bands not manufactured");
        check(SurveyMapReview.representativeByBand(List.of()).isEmpty(), "empty representatives");
        fails(UnsupportedOperationException.class, selected::clear, "representative map immutable");
        check(source.equals(List.of(e, a, b, c, d)), "representatives leave source unchanged");
        source.clear();
        check(selected.get(SurveyImageBand.SMALL) == b, "representatives own snapshot");
    }

    private static void groupedIds() {
        AcceptedSurvey a = survey("A", 2), b = survey("B", 8), c = survey("C", 10);
        List<AcceptedSurvey> source = new ArrayList<>(List.of(c, b, a, b));
        Map<SurveyImageBand, List<String>> grouped = SurveyMapReview.idsByBand(source);
        check(List.copyOf(grouped.keySet()).equals(List.of(SurveyImageBand.SMALL, SurveyImageBand.MEDIUM)), "group keys in enum order");
        check(grouped.get(SurveyImageBand.SMALL).equals(List.of("B", "A", "B")), "nested IDs preserve order and repetitions");
        check(grouped.get(SurveyImageBand.MEDIUM).equals(List.of("C")), "other band projected");
        check(!grouped.containsKey(SurveyImageBand.LARGE), "absent band omitted");
        check(SurveyMapReview.idsByBand(List.of()).isEmpty(), "empty grouped map");
        fails(UnsupportedOperationException.class, grouped::clear, "outer group map immutable");
        fails(UnsupportedOperationException.class, () -> grouped.get(SurveyImageBand.SMALL).add("X"), "nested list immutable");
        check(source.equals(List.of(c, b, a, b)), "grouping leaves source unchanged");
        source.clear();
        check(grouped.get(SurveyImageBand.SMALL).size() == 3, "grouped IDs own snapshot");
    }

    private static void validation() {
        fails(IllegalArgumentException.class, () -> SurveyMapReview.byId(null), "null index source rejected");
        fails(IllegalArgumentException.class, () -> SurveyMapReview.representativeByBand(null), "null representative source rejected");
        fails(IllegalArgumentException.class, () -> SurveyMapReview.idsByBand(null), "null grouped source rejected");
        List<AcceptedSurvey> invalid = Arrays.asList(survey("A", 2), null);
        fails(NullPointerException.class, () -> SurveyMapReview.byId(invalid), "null index element rejected");
        fails(NullPointerException.class, () -> SurveyMapReview.representativeByBand(invalid), "null representative element rejected");
        fails(NullPointerException.class, () -> SurveyMapReview.idsByBand(invalid), "null group element rejected");
    }

    private static void manifest() throws Exception {
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        List<AcceptedSurvey> source = registry.snapshot();
        Map<String, AcceptedSurvey> index = SurveyMapReview.byId(source);
        check(List.copyOf(index.values()).equals(source), "manifest index parity");
        check(index.get("SUR-1602").getCount() == 10, "accepted first duplicate remains");
        Map<SurveyImageBand, AcceptedSurvey> selected = SurveyMapReview.representativeByBand(source);
        check(selected.get(SurveyImageBand.SMALL).getId().equals("SUR-తెలుగు"), "manifest small representative");
        check(selected.get(SurveyImageBand.MEDIUM).getId().equals("SUR-1602"), "manifest medium representative");
        check(selected.get(SurveyImageBand.LARGE).getId().equals("SUR-1601"), "manifest large representative");
        Map<SurveyImageBand, List<String>> grouped = SurveyMapReview.idsByBand(source);
        check(grouped.get(SurveyImageBand.SMALL).equals(List.of("SUR-1603", "SUR-తెలుగు")), "manifest small IDs retain both records");
        check(grouped.values().stream().mapToLong(List::size).sum() == source.size(), "grouped ID count equals accepted count");
        check(registry.snapshot().equals(source) && registry.size() == 4, "registry unchanged");
    }

    public static void main(String[] args) throws Exception {
        index();
        representatives();
        groupedIds();
        validation();
        manifest();
        System.out.println(passed + " checks passed");
    }
}
