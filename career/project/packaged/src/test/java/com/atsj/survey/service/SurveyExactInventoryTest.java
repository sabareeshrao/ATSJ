package com.atsj.survey.service;

import java.math.BigInteger;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;

public final class SurveyExactInventoryTest {
    private static int checks;
    private static BigInteger n(long value) { return BigInteger.valueOf(value); }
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

    private static void invariants() {
        SurveyExactTotals zero = SurveyExactTotals.empty();
        check(zero.surveys().signum() == 0 && zero.images().signum() == 0 && zero.bytes().signum() == 0, "Empty exact identity");
        check(new SurveyExactTotals(n(1), n(1), n(0)).bytesAsLongExact() == 0, "Zero bytes allowed");
        rejects(NullPointerException.class, "MISSING_EXACT_SURVEYS", () -> new SurveyExactTotals(null, n(0), n(0)));
        rejects(NullPointerException.class, "MISSING_EXACT_IMAGES", () -> new SurveyExactTotals(n(0), null, n(0)));
        rejects(NullPointerException.class, "MISSING_EXACT_BYTES", () -> new SurveyExactTotals(n(0), n(0), null));
        rejects(IllegalArgumentException.class, "NEGATIVE_EXACT_TOTAL", () -> new SurveyExactTotals(n(-1), n(0), n(0)));
        rejects(IllegalArgumentException.class, "NEGATIVE_EXACT_TOTAL", () -> new SurveyExactTotals(n(1), n(-1), n(0)));
        rejects(IllegalArgumentException.class, "NEGATIVE_EXACT_TOTAL", () -> new SurveyExactTotals(n(1), n(1), n(-1)));
        rejects(IllegalArgumentException.class, "INCONSISTENT_EXACT_TOTAL", () -> new SurveyExactTotals(n(0), n(1), n(0)));
        rejects(IllegalArgumentException.class, "INCONSISTENT_EXACT_TOTAL", () -> new SurveyExactTotals(n(0), n(0), n(1)));
        rejects(IllegalArgumentException.class, "INCONSISTENT_EXACT_TOTAL", () -> new SurveyExactTotals(n(2), n(1), n(0)));
        rejects(IllegalArgumentException.class, "INCONSISTENT_EXACT_TOTAL", () -> new SurveyExactTotals(n(1), n((long)Integer.MAX_VALUE + 1), n(0)));
        rejects(IllegalArgumentException.class, "INCONSISTENT_EXACT_TOTAL", () -> new SurveyExactTotals(n(1), n(1), n(Long.MAX_VALUE).add(n(1))));
        rejects(NullPointerException.class, "MISSING_EXACT_SURVEY", () -> SurveyExactTotals.from(null));
        rejects(NullPointerException.class, "MISSING_EXACT_TOTAL", () -> zero.plus(null));
    }

    private static void compositionAndNarrowing() {
        SurveyExactTotals a = SurveyExactTotals.from(survey("A", Integer.MAX_VALUE, Long.MAX_VALUE));
        SurveyExactTotals b = SurveyExactTotals.from(survey("B", 1, 1));
        SurveyExactTotals c = SurveyExactTotals.from(survey("C", 2, 2));
        SurveyExactTotals combined = a.plus(b);
        check(a.bytesAsLongExact() == Long.MAX_VALUE, "Largest long converts exactly");
        check(combined.bytes().equals(new BigInteger("9223372036854775808")), "Max plus one exact");
        check(combined.images().equals(new BigInteger("2147483648")), "Image aggregation crosses int safely");
        rejects(ArithmeticException.class, null, combined::bytesAsLongExact);
        check(a.bytes().equals(n(Long.MAX_VALUE)), "Operands stay immutable");
        check(a.plus(SurveyExactTotals.empty()).equals(a), "Right identity");
        check(SurveyExactTotals.empty().plus(a).equals(a), "Left identity");
        check(a.plus(b).equals(b.plus(a)), "Component-wise commutativity");
        check(a.plus(b).plus(c).equals(a.plus(b.plus(c))), "Component-wise associativity");
        check(a.plus(a).bytes().equals(new BigInteger("18446744073709551614")), "Two maximum byte metadata values exact");
        SurveyExactTotals repeated = a;
        for (int i = 0; i < 64; i++) repeated = repeated.plus(repeated);
        check(repeated.surveys().equals(BigInteger.ONE.shiftLeft(64)), "Synthetic disjoint-summary composition exceeds long count");
        check(repeated.images().equals(n(Integer.MAX_VALUE).shiftLeft(64)), "Synthetic image total remains exact");
        check(repeated.bytes().equals(n(Long.MAX_VALUE).shiftLeft(64)), "Synthetic byte total remains exact");
        check(repeated.surveys().compareTo(n(Long.MAX_VALUE)) > 0, "No primitive aggregate ceiling");
    }

    private static void filteringAndOwnership() {
        AcceptedSurvey a = survey("A", 1, 0), b = survey("B", 2, 3);
        List<AcceptedSurvey> input = new ArrayList<>(List.of(a, b, b));
        AtomicInteger calls = new AtomicInteger();
        var filtered = SurveyExactInventory.summarize(input, s -> { calls.incrementAndGet(); return s.getCount() >= 2; });
        check(calls.get() == 3, "Predicate once per occurrence");
        check(filtered.surveys().equals(n(2)), "Duplicate accepted occurrences retained");
        check(filtered.images().equals(n(4)) && filtered.bytes().equals(n(6)), "Filtered totals reflect repetitions");
        check(input.equals(List.of(a, b, b)), "Input list unchanged");
        input.clear();
        check(filtered.bytes().equals(n(6)), "Result independent of later source mutation");
        check(SurveyExactInventory.summarize(input, s -> true).equals(SurveyExactTotals.empty()), "Empty list identity");
        check(SurveyExactInventory.summarize(List.of(a), s -> false).equals(SurveyExactTotals.empty()), "Reject-all identity");
        rejects(IllegalArgumentException.class, "MISSING_EXACT_SOURCE", () -> SurveyExactInventory.summarize(null, s -> true));
        rejects(IllegalArgumentException.class, "MISSING_EXACT_RULE", () -> SurveyExactInventory.summarize(List.of(a), null));
        calls.set(0);
        rejects(NullPointerException.class, null, () -> SurveyExactInventory.summarize(Arrays.asList(a, null), s -> { calls.incrementAndGet(); return true; }));
        check(calls.get() == 0, "Null source element rejected before predicate");
        rejects(IllegalStateException.class, "RULE_FAILED", () -> SurveyExactInventory.summarize(List.of(a), s -> { throw new IllegalStateException("RULE_FAILED"); }));
        var all = SurveyExactInventory.summarize(List.of(a, b), s -> true);
        var partitioned = SurveyExactInventory.summarize(List.of(a), s -> true).plus(SurveyExactInventory.summarize(List.of(b), s -> true));
        check(all.equals(partitioned), "Independent partition totals combine exactly");
    }

    private static void manifestIntegration() throws Exception {
        SurveyRegistry ordinary = new SurveyRegistry();
        new ManifestImporter(ordinary).importFile(Path.of("packaged/fixtures/manifest/mixed.tsv"));
        var before = ordinary.snapshot();
        var exact = SurveyExactInventory.summarize(before, s -> true);
        var legacy = SurveyNumericReview.summarize(before, s -> true);
        check(exact.surveys().equals(n(4)) && exact.images().equals(n(37)) && exact.bytes().equals(n(370)), "Ordinary manifest exact totals");
        check(exact.surveys().equals(n(legacy.getSurveys())) && exact.images().equals(n(legacy.getImages())) && exact.bytes().equals(n(legacy.getBytes())), "Legacy in-range totals agree");
        check(before.equals(ordinary.snapshot()), "Ordinary registry unchanged");

        SurveyRegistry big = new SurveyRegistry();
        new ManifestImporter(big).importFile(Path.of("packaged/fixtures/manifest/large-totals.tsv"));
        var bigBefore = big.snapshot();
        var bigExact = SurveyExactInventory.summarize(bigBefore, s -> true);
        check(big.size() == 2, "Both maximum metadata records accepted");
        check(bigExact.surveys().equals(n(2)) && bigExact.images().equals(new BigInteger("4294967294")), "Large image total exact");
        check(bigExact.bytes().equals(new BigInteger("18446744073709551614")), "Large manifest byte total exact");
        rejects(ArithmeticException.class, null, bigExact::bytesAsLongExact);
        rejects(ArithmeticException.class, null, () -> SurveyNumericReview.summarize(bigBefore, s -> true));
        check(bigBefore.equals(big.snapshot()), "Large registry unchanged");
    }

    public static void main(String[] args) throws Exception {
        invariants();
        compositionAndNarrowing();
        filteringAndOwnership();
        manifestIntegration();
        System.out.println(checks + " checks passed");
    }
}
