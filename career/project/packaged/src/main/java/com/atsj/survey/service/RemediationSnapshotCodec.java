package com.atsj.survey.service;

import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Objects;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.*;
import com.atsj.survey.service.RemediationReview.Category;
import com.atsj.survey.service.RemediationReview.Item;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class RemediationSnapshotCodec {
    public static final String VERSION = "ATSJ-SESSION/1";
    public static final int MAX_BYTES = 262144;
    public static final int MAX_ITEM_DECISIONS = 64;
    public static final int MAX_DECISIONS = 1024;
    private RemediationSnapshotCodec() {}

    public enum ErrorCode { SIZE, UTF8, VERSION, STRUCTURE, COUNT, ITEM, HISTORY, STATE, SELECTION, NONCANONICAL }
    public static final class SnapshotException extends IllegalArgumentException {
        @java.io.Serial
        private static final long serialVersionUID = 1L;
        private final ErrorCode code;
        private SnapshotException(ErrorCode code) {
            super("SNAPSHOT_" + code);
            this.code = code;
        }
        public ErrorCode code() { return code; }
    }
    private static SnapshotException bad(ErrorCode code) { return new SnapshotException(code); }
    private static void requireBound(int bytes) {
        if (bytes > MAX_BYTES) throw bad(ErrorCode.SIZE);
    }
    private static String flags(Optional<Comparison> comparison) {
        return comparison.map(c -> (c.filenameMatch() ? "1" : "0")
                + (c.sizeMatch() ? "1" : "0") + (c.digestMatch() ? "1" : "0")).orElse("-");
    }

    public static byte[] encode(RemediationSession session) {
        Objects.requireNonNull(session, "session");
        var out = new StringBuilder(VERSION).append('\n')
                .append("scope=").append(session.reviewId()).append('\n')
                .append("totalIssues=").append(session.totalIssues()).append('\n')
                .append("selected=").append(session.items().size()).append('\n');
        long decisions = 0;
        for (var item : session.items()) {
            var row = item.issue().row();
            int count = item.history().size();
            decisions += count;
            if (count > MAX_ITEM_DECISIONS || decisions > MAX_DECISIONS) throw bad(ErrorCode.COUNT);
            out.append(String.join("\t", "I", Integer.toString(item.key().line()),
                    item.issue().category().name(), row.status().name(), row.code().name(),
                    flags(row.comparison()), item.state().name(), Integer.toString(count))).append('\n');
            for (int i = 0; i < count; i++) {
                var d = item.history().get(i).decision();
                out.append(String.join("\t", "D", Integer.toString(i + 1), d.action().name(),
                        d.actor(), d.at().toString(), d.reason())).append('\n');
            }
        }
        byte[] bytes = out.append("END\n").toString().getBytes(StandardCharsets.UTF_8);
        requireBound(bytes.length);
        return bytes;
    }

    private static final class Cursor {
        private final String[] lines;
        private int index;
        Cursor(String text) { lines = text.split("\n", -1); }
        String next() {
            if (index >= lines.length) throw bad(ErrorCode.STRUCTURE);
            return lines[index++];
        }
        String field(String prefix) {
            String line = next();
            if (!line.startsWith(prefix)) throw bad(ErrorCode.STRUCTURE);
            return line.substring(prefix.length());
        }
        void end() {
            if (!"END".equals(next()) || !"".equals(next()) || index != lines.length)
                throw bad(ErrorCode.STRUCTURE);
        }
    }
    private static int count(String value, int max, ErrorCode code) {
        try {
            int n = Integer.parseInt(value);
            if (n < 0 || n > max || !Integer.toString(n).equals(value)) throw bad(code);
            return n;
        } catch (NumberFormatException ex) {
            throw bad(code);
        }
    }
    private static Optional<Comparison> comparison(String value) {
        if ("-".equals(value)) return Optional.empty();
        if (!value.matches("[01]{3}")) throw bad(ErrorCode.ITEM);
        return Optional.of(new Comparison(value.charAt(0) == '1', value.charAt(1) == '1', value.charAt(2) == '1'));
    }
    private static RemediationWorkItem newItem(String scope, String[] fields) {
        try {
            int line = count(fields[1], BatchRequestManifest.MAX_ROWS + 1, ErrorCode.ITEM);
            var row = new Row(line, Status.valueOf(fields[3]), Code.valueOf(fields[4]), comparison(fields[5]));
            return RemediationWorkItem.open(scope, new Item(Category.valueOf(fields[2]), row));
        } catch (IllegalArgumentException ex) {
            throw bad(ErrorCode.ITEM);
        }
    }
    private static RemediationWorkItem replay(RemediationWorkItem item, String[] fields, int revision) {
        if (fields.length != 6 || !"D".equals(fields[0])
                || count(fields[1], MAX_ITEM_DECISIONS, ErrorCode.HISTORY) != revision)
            throw bad(ErrorCode.HISTORY);
        try {
            Instant at = Instant.parse(fields[4]);
            if (!at.toString().equals(fields[4])) throw bad(ErrorCode.HISTORY);
            var decision = new Decision(Action.valueOf(fields[2]), fields[3], fields[5], at);
            if (!decision.reason().equals(fields[5])) throw bad(ErrorCode.HISTORY);
            return item.apply(decision);
        } catch (RuntimeException ex) {
            // Only expected domain and time validation failures become malformed history.
            if (ex instanceof IllegalArgumentException || ex instanceof IllegalStateException
                    || ex instanceof java.time.DateTimeException) throw bad(ErrorCode.HISTORY);
            throw ex;
        }
    }

    public static RemediationSession decode(byte[] bytes) {
        Objects.requireNonNull(bytes, "bytes");
        requireBound(bytes.length);
        final String text;
        try { text = StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(bytes)).toString(); }
        catch (CharacterCodingException ex) { throw bad(ErrorCode.UTF8); }
        var cursor = new Cursor(text);
        if (!VERSION.equals(cursor.next())) throw bad(ErrorCode.VERSION);
        String scope = cursor.field("scope=");
        try { new Key(scope, 2); } catch (IllegalArgumentException ex) { throw bad(ErrorCode.SELECTION); }
        int total = count(cursor.field("totalIssues="), BatchRequestManifest.MAX_ROWS, ErrorCode.COUNT);
        int selected = count(cursor.field("selected="), total, ErrorCode.COUNT);
        var items = new ArrayList<RemediationWorkItem>();
        int allDecisions = 0;
        for (int i = 0; i < selected; i++) {
            String[] f = cursor.next().split("\t", -1);
            if (f.length != 8 || !"I".equals(f[0])) throw bad(ErrorCode.ITEM);
            var item = newItem(scope, f);
            int revisions = count(f[7], MAX_ITEM_DECISIONS, ErrorCode.COUNT);
            allDecisions += revisions;
            if (allDecisions > MAX_DECISIONS) throw bad(ErrorCode.COUNT);
            for (int revision = 1; revision <= revisions; revision++) {
                item = replay(item, cursor.next().split("\t", -1), revision);
            }
            if (!item.state().name().equals(f[6])) throw bad(ErrorCode.STATE);
            items.add(item);
        }
        cursor.end();
        final RemediationSession session;
        try { session = RemediationSession.restored(scope, total, items); }
        catch (IllegalArgumentException ex) { throw bad(ErrorCode.SELECTION); }
        if (!Arrays.equals(bytes, encode(session))) throw bad(ErrorCode.NONCANONICAL);
        return session;
    }

    public static RemediationSession read(Path path) throws IOException {
        try (var input = Files.newInputStream(path)) {
            return decode(input.readNBytes(MAX_BYTES + 1));
        }
    }
    public static Path publish(RemediationSession session, Path path) throws IOException {
        byte[] bytes = encode(session);
        return CsvFilePublisher.publishStaged(path, CsvFilePublisher.Mode.CREATE,
                staged -> Files.write(staged, bytes, StandardOpenOption.WRITE, StandardOpenOption.TRUNCATE_EXISTING));
    }
}
