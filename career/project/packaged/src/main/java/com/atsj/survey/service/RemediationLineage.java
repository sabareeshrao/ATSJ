package com.atsj.survey.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Arrays;
import java.util.HexFormat;
import java.util.Objects;
import java.util.regex.Pattern;

public final class RemediationLineage {
    public static final String VERSION = "ATSJ-LINEAGE/1";
    public static final String ROOT = "ROOT";
    private static final Pattern HASH = Pattern.compile("[0-9a-f]{64}");
    public static final int MAX_BYTES = RemediationSnapshotCodec.MAX_BYTES + VERSION.length() + 1 + 7 + 64 + 1;
    private RemediationLineage() {}

    public enum Code { SIZE, HEADER, PARENT_FORMAT, ROOT_HISTORY, PARENT_MISMATCH, METADATA, HISTORY, EMPTY_BATCH }
    public static final class LineageException extends IllegalArgumentException {
        @java.io.Serial
        private static final long serialVersionUID = 1L;
        private final Code code;
        private LineageException(Code code) { super("LINEAGE_" + code); this.code = code; }
        public Code code() { return code; }
    }
    private static LineageException bad(Code code) { return new LineageException(code); }
    private static String hash(String value) {
        if (value == null || !HASH.matcher(value).matches()) throw bad(Code.PARENT_FORMAT);
        return value;
    }

    public static final class Entry {
        private final String parent;
        private final RemediationSession session;
        private final byte[] canonical;
        private final String fingerprint;
        private Entry(String parent, RemediationSession session) {
            this.parent = ROOT.equals(parent) ? ROOT : hash(parent);
            this.session = Objects.requireNonNull(session, "session");
            if (ROOT.equals(parent) && session.items().stream().anyMatch(i -> !i.history().isEmpty()))
                throw bad(Code.ROOT_HISTORY);
            byte[] header = (VERSION + "\nparent=" + parent + "\n").getBytes(StandardCharsets.US_ASCII);
            byte[] payload = RemediationSnapshotCodec.encode(session);
            canonical = Arrays.copyOf(header, header.length + payload.length);
            System.arraycopy(payload, 0, canonical, header.length, payload.length);
            fingerprint = sha256(canonical);
        }
        public String parent() { return parent; }
        public RemediationSession session() { return session; }
        public String fingerprint() { return fingerprint; }
        public byte[] bytes() { return canonical.clone(); }
    }

    private static String sha256(byte[] bytes) {
        try { return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(bytes)); }
        catch (NoSuchAlgorithmException ex) { throw new IllegalStateException("SHA_256_UNAVAILABLE", ex); }
    }
    public static Entry root(RemediationSession session) { return new Entry(ROOT, session); }

    public static Entry decode(byte[] input) {
        Objects.requireNonNull(input, "input");
        if (input.length > MAX_BYTES) throw bad(Code.SIZE);
        byte[] bytes = input.clone();
        byte[] prefix = (VERSION + "\nparent=").getBytes(StandardCharsets.US_ASCII);
        if (bytes.length < prefix.length || !Arrays.equals(prefix, Arrays.copyOf(bytes, prefix.length)))
            throw bad(Code.HEADER);
        int end = prefix.length;
        while (end < bytes.length && bytes[end] != '\n' && end - prefix.length <= 64) end++;
        if (end >= bytes.length || bytes[end] != '\n' || end - prefix.length > 64)
            throw bad(Code.HEADER);
        String parent = new String(bytes, prefix.length, end-prefix.length, StandardCharsets.US_ASCII);
        var entry = new Entry(parent, RemediationSnapshotCodec.decode(Arrays.copyOfRange(bytes, end+1, bytes.length)));
        if (!Arrays.equals(entry.canonical, bytes)) throw bad(Code.HEADER);
        return entry;
    }
    public static Entry read(Path path) throws IOException {
        try (var in = Files.newInputStream(path)) { return decode(in.readNBytes(MAX_BYTES + 1)); }
    }
    public static void requireParent(Entry parent, String expectedFingerprint) {
        Objects.requireNonNull(parent, "parent");
        if (!parent.fingerprint.equals(hash(expectedFingerprint))) throw bad(Code.PARENT_MISMATCH);
    }

    // A valid single-batch edge must preserve every original issue and all accepted history.
    public static int verify(Entry parent, Entry child) {
        Objects.requireNonNull(child, "child");
        requireParent(parent, child.parent);
        var prior = parent.session;
        var next = child.session;
        var before = prior.items();
        var after = next.items();
        if (!prior.reviewId().equals(next.reviewId()) || prior.totalIssues() != next.totalIssues()
                || before.size() != after.size()) throw bad(Code.METADATA);
        int added = 0;
        for (int i = 0; i < before.size(); i++) {
            var a = before.get(i);
            var b = after.get(i);
            if (!a.key().equals(b.key()) || !a.issue().equals(b.issue())) throw bad(Code.METADATA);
            var oldHistory = a.history();
            var newHistory = b.history();
            int delta = newHistory.size() - oldHistory.size();
            if (delta < 0 || delta > 1 || !newHistory.subList(0, oldHistory.size()).equals(oldHistory))
                throw bad(Code.HISTORY);
            added += delta;
        }
        if (added == 0) throw bad(Code.EMPTY_BATCH);
        return added;
    }

    public static Entry successor(Entry parent, String expectedFingerprint, RemediationSession next) {
        requireParent(parent, expectedFingerprint);
        var child = new Entry(parent.fingerprint, next);
        verify(parent, child);
        return child;
    }

    // Root and successor paths are separate, so both enforce their own invariants before writing.
    public static Path publishRoot(RemediationSession initial, Path path) throws IOException {
        return publish(root(initial), path);
    }
    public static Path publishSuccessor(Entry parent, String expectedFingerprint, RemediationSession next,
                                        Path path) throws IOException {
        return publish(successor(parent, expectedFingerprint, next), path);
    }
    private static Path publish(Entry entry, Path path) throws IOException {
        return CsvFilePublisher.publishStaged(path, CsvFilePublisher.Mode.CREATE,
                staged -> Files.write(staged, entry.canonical, StandardOpenOption.WRITE,
                        StandardOpenOption.TRUNCATE_EXISTING));
    }
}
