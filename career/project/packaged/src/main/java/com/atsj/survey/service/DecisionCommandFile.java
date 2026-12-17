package com.atsj.survey.service;

import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.DateTimeException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import com.atsj.survey.service.RemediationSession.Command;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class DecisionCommandFile {
    public static final int MAX_BYTES = 65536;
    public static final int MAX_ROWS = BatchRequestManifest.MAX_ROWS;
    public static final String VERSION = "ATSJ-DECISIONS/1";
    public static final String HEADER = "reviewId\tline\texpectedRevision\taction\tactor\tat\treason";
    private DecisionCommandFile() {}

    public enum FileCode { TOO_LARGE, INVALID_UTF8, VERSION, HEADER, TOO_MANY_ROWS }
    public enum RowCode { COLUMNS, REVIEW_ID, ITEM_LINE, REVISION, ACTION, ACTOR, TIMESTAMP, REASON }
    public sealed interface ParseResult permits Malformed, Parsed {}
    public record Malformed(FileCode code) implements ParseResult {
        public Malformed { Objects.requireNonNull(code, "code"); }
    }
    public sealed interface Row permits Accepted, Invalid { int line(); }
    public record Accepted(int line, Command command) implements Row {
        public Accepted { requireLine(line); Objects.requireNonNull(command, "command"); }
    }
    public record Invalid(int line, RowCode code) implements Row {
        public Invalid { requireLine(line); Objects.requireNonNull(code, "code"); }
    }
    public record Parsed(List<Row> rows) implements ParseResult {
        public Parsed {
            rows = List.copyOf(rows);
            if (rows.size() > MAX_ROWS) throw new IllegalArgumentException("COMMAND_ROW_LIMIT");
            for (int i = 0; i < rows.size(); i++) {
                if (rows.get(i).line() != i + 3) throw new IllegalArgumentException("COMMAND_PHYSICAL_LINE");
            }
        }
    }
    private static void requireLine(int physicalLine) {
        if (physicalLine < 3 || physicalLine > MAX_ROWS + 2)
            throw new IllegalArgumentException("COMMAND_PHYSICAL_LINE");
    }

    public static ParseResult read(Path file) throws IOException {
        Objects.requireNonNull(file, "file");
        try (var input = Files.newInputStream(file)) {
            return parse(input.readNBytes(MAX_BYTES + 1));
        }
    }

    public static ParseResult parse(byte[] bytes) {
        Objects.requireNonNull(bytes, "bytes");
        if (bytes.length > MAX_BYTES) return new Malformed(FileCode.TOO_LARGE);
        final String text;
        try {
            text = StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(bytes)).toString();
        } catch (CharacterCodingException ex) {
            return new Malformed(FileCode.INVALID_UTF8);
        }
        String[] lines = text.split("\\r?\\n", -1);
        if (!VERSION.equals(lines[0])) return new Malformed(FileCode.VERSION);
        if (lines.length < 2 || !HEADER.equals(lines[1])) return new Malformed(FileCode.HEADER);
        int end = lines.length;
        if (end > 2 && lines[end - 1].isEmpty()) end--;
        if (end - 2 > MAX_ROWS) return new Malformed(FileCode.TOO_MANY_ROWS);
        var rows = new ArrayList<Row>();
        for (int i = 2; i < end; i++) rows.add(parseRow(i + 1, lines[i]));
        return new Parsed(rows);
    }

    private static int canonicalNonnegative(String value) {
        int n = Integer.parseInt(value);
        if (n < 0 || !Integer.toString(n).equals(value)) throw new NumberFormatException("NONCANONICAL");
        return n;
    }

    private static Row parseRow(int physicalLine, String text) {
        String[] f = text.split("\\t", -1);
        if (f.length != 7) return new Invalid(physicalLine, RowCode.COLUMNS);
        final int itemLine;
        try { itemLine = canonicalNonnegative(f[1]); }
        catch (NumberFormatException ex) { return new Invalid(physicalLine, RowCode.ITEM_LINE); }
        if (itemLine < 2 || itemLine > MAX_ROWS + 1) return new Invalid(physicalLine, RowCode.ITEM_LINE);
        final Key key;
        try { key = new Key(f[0], itemLine); }
        catch (IllegalArgumentException ex) { return new Invalid(physicalLine, RowCode.REVIEW_ID); }
        final int revision;
        try { revision = canonicalNonnegative(f[2]); }
        catch (NumberFormatException ex) { return new Invalid(physicalLine, RowCode.REVISION); }
        final Action action;
        try { action = Action.valueOf(f[3]); }
        catch (IllegalArgumentException ex) { return new Invalid(physicalLine, RowCode.ACTION); }
        final Instant at;
        try { at = Instant.parse(f[5]); }
        catch (DateTimeException ex) { return new Invalid(physicalLine, RowCode.TIMESTAMP); }
        if (!at.toString().equals(f[5])) return new Invalid(physicalLine, RowCode.TIMESTAMP);
        final Decision decision;
        try { decision = new Decision(action, f[4], f[6], at); }
        catch (IllegalArgumentException ex) {
            return switch (ex.getMessage()) {
                case "REMEDIATION_ACTOR" -> new Invalid(physicalLine, RowCode.ACTOR);
                case "REMEDIATION_REASON" -> new Invalid(physicalLine, RowCode.REASON);
                default -> throw ex;
            };
        }
        if (!decision.reason().equals(f[6])) return new Invalid(physicalLine, RowCode.REASON);
        return new Accepted(physicalLine, new Command(key, revision, decision));
    }
}
