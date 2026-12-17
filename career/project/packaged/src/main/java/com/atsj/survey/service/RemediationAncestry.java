package com.atsj.survey.service;

import java.io.IOException;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.regex.Pattern;
import com.atsj.survey.service.RemediationLineage.Entry;
import com.atsj.survey.service.RemediationLineage.LineageException;

public final class RemediationAncestry {
    public static final int MAX_EDGES = 128;
    private static final Pattern HASH = Pattern.compile("[0-9a-f]{64}");
    private RemediationAncestry() {}

    @FunctionalInterface public interface Resolver {
        Optional<Entry> resolve(String fingerprint) throws IOException;
    }
    public enum Code { TIP_MISMATCH, MISSING_PARENT, PARENT_CONTENT_MISMATCH, INVALID_EDGE, DEPTH_LIMIT, ROOT_MISMATCH }
    public sealed interface Result permits Complete, Rejected {}
    public record Complete(List<String> fingerprints, int acceptedDecisions) implements Result {
        public Complete { fingerprints = List.copyOf(fingerprints); }
        public int edges() { return fingerprints.size() - 1; }
    }
    public record Rejected(Code code, String fingerprint, int verifiedEdges, String detail) implements Result {}

    private static String requireHash(String value) {
        if (value == null || !HASH.matcher(value).matches())
            throw new IllegalArgumentException("ANCESTRY_FINGERPRINT");
        return value;
    }
    // Local exact-name read adapter; only absent files become Optional.empty.
    public static Resolver directory(Path directory) {
        Objects.requireNonNull(directory, "directory");
        return fingerprint -> {
            try { return Optional.of(RemediationLineage.read(directory.resolve(requireHash(fingerprint) + ".entry"))); }
            catch (NoSuchFileException absent) { return Optional.empty(); }
        };
    }

    public static Result walk(Entry tip, String expectedTip, String expectedRoot,
                              int maxEdges, Resolver resolver) throws IOException {
        Objects.requireNonNull(tip, "tip");
        requireHash(expectedTip);
        requireHash(expectedRoot);
        Objects.requireNonNull(resolver, "resolver");
        if (maxEdges < 0 || maxEdges > MAX_EDGES)
            throw new IllegalArgumentException("ANCESTRY_EDGE_BUDGET");
        if (!tip.fingerprint().equals(expectedTip))
            return new Rejected(Code.TIP_MISMATCH, expectedTip, 0, "tip fingerprint differs");

        var reverse = new ArrayList<String>();
        Entry current = tip;
        reverse.add(current.fingerprint());
        int edges = 0;
        int decisions = 0;
        while (true) {
            if (RemediationLineage.ROOT.equals(current.parent())) {
                if (!current.fingerprint().equals(expectedRoot))
                    return new Rejected(Code.ROOT_MISMATCH, current.fingerprint(), edges, "root fingerprint differs");
                Collections.reverse(reverse);
                return new Complete(reverse, decisions);
            }
            String requested = current.parent();
            if (edges == maxEdges)
                return new Rejected(Code.DEPTH_LIMIT, requested, edges, "next edge exceeds budget");
            var found = Objects.requireNonNull(resolver.resolve(requested), "resolver result");
            if (found.isEmpty())
                return new Rejected(Code.MISSING_PARENT, requested, edges, "parent entry absent");
            Entry parent = found.get();
            if (!parent.fingerprint().equals(requested))
                return new Rejected(Code.PARENT_CONTENT_MISMATCH, requested, edges, "resolved bytes differ");
            try { decisions = Math.addExact(decisions, RemediationLineage.verify(parent, current)); }
            catch (LineageException invalid) {
                return new Rejected(Code.INVALID_EDGE, current.fingerprint(), edges, invalid.code().name());
            }
            edges++;
            current = parent;
            reverse.add(current.fingerprint());
        }
    }
}
