package com.atsj.survey.service;

import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.InvalidPathException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public final class BatchRequestManifest {
    public static final int MAX_BYTES = 65536;
    public static final int MAX_ROWS = 256;
    private static final String HEADER = "artifact\treceipt";

    private BatchRequestManifest() {}

    public sealed interface Row permits Accepted, Rejected {
        int line();
    }
    public record Accepted(int line, ArtifactReceiptBatch.Request request) implements Row {
        public Accepted {
            if (line < 2) throw new IllegalArgumentException("INVALID_DATA_LINE");
            Objects.requireNonNull(request, "request");
        }
    }
    public record Rejected(int line, String code) implements Row {
        public Rejected {
            if (line < 2) throw new IllegalArgumentException("INVALID_DATA_LINE");
            if (code == null || code.isBlank()) throw new IllegalArgumentException("MISSING_ROW_CODE");
        }
    }
    public record Parsed(List<Row> rows) {
        public Parsed {
            rows = List.copyOf(rows);
        }
        public List<ArtifactReceiptBatch.Request> requests() {
            return rows.stream().filter(Accepted.class::isInstance).map(Accepted.class::cast)
                    .map(Accepted::request).toList();
        }
        public long rejectedCount() {
            return rows.stream().filter(Rejected.class::isInstance).count();
        }
    }

    public static Parsed read(Path manifest, Path root) throws IOException {
        Objects.requireNonNull(root, "root");
        Path realRoot = root.toRealPath();
        if (!Files.isDirectory(realRoot)) throw new IllegalArgumentException("REQUEST_ROOT_NOT_DIRECTORY");
        byte[] bytes;
        try (var input = Files.newInputStream(manifest)) {
            bytes = input.readNBytes(MAX_BYTES + 1);
        }
        if (bytes.length > MAX_BYTES) throw new IllegalArgumentException("REQUEST_MANIFEST_TOO_LARGE");
        final String text;
        try {
            text = StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(bytes)).toString();
        } catch (CharacterCodingException ex) {
            throw new IllegalArgumentException("REQUEST_MANIFEST_INVALID_UTF8", ex);
        }
        String[] lines = text.split("\r?\n", -1);
        if (!HEADER.equals(lines[0])) throw new IllegalArgumentException("REQUEST_MANIFEST_HEADER");
        int end = lines.length;
        if (end > 1 && lines[end - 1].isEmpty()) end--;
        if (end - 1 > MAX_ROWS) throw new IllegalArgumentException("REQUEST_MANIFEST_TOO_MANY_ROWS");
        List<Row> rows = new ArrayList<>();
        for (int i = 1; i < end; i++) {
            String[] fields = lines[i].split("\t", -1);
            if (fields.length != 2) {
                rows.add(new Rejected(i + 1, "REQUEST_ROW_COLUMNS"));
                continue;
            }
            try {
                Path artifact = resolve(realRoot, fields[0]);
                Path receipt = resolve(realRoot, fields[1]);
                rows.add(new Accepted(i + 1, new ArtifactReceiptBatch.Request(artifact, receipt)));
            } catch (IllegalArgumentException ex) {
                rows.add(new Rejected(i + 1, ex.getMessage()));
            }
        }
        return new Parsed(rows);
    }

    private static Path resolve(Path root, String value) {
        if (value.isBlank() || value.startsWith("/") || value.indexOf('\\') >= 0
                || value.indexOf(':') >= 0
                || value.codePoints().anyMatch(cp -> Character.isISOControl(cp)
                        || Character.getType(cp) == Character.SURROGATE)) {
            throw new IllegalArgumentException("REQUEST_PATH_POLICY");
        }
        Path candidate = root;
        for (String component : value.split("/", -1)) {
            if (component.isEmpty() || component.equals(".") || component.equals("..")) {
                throw new IllegalArgumentException("REQUEST_PATH_POLICY");
            }
            try {
                Path segment = Path.of(component);
                if (segment.isAbsolute() || segment.getNameCount() != 1) {
                    throw new IllegalArgumentException("REQUEST_PATH_POLICY");
                }
                candidate = candidate.resolve(segment).normalize();
            } catch (InvalidPathException ex) {
                throw new IllegalArgumentException("REQUEST_PATH_POLICY", ex);
            }
            if (!candidate.startsWith(root)) throw new IllegalArgumentException("REQUEST_PATH_POLICY");
            if (Files.isSymbolicLink(candidate)) throw new IllegalArgumentException("REQUEST_PATH_SYMLINK");
        }
        return candidate;
    }
}
