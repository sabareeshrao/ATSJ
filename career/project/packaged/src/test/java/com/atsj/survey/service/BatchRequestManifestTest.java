package com.atsj.survey.service;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Comparator;
import java.util.List;
import com.atsj.survey.service.BatchRequestManifest.Accepted;
import com.atsj.survey.service.BatchRequestManifest.Rejected;

public final class BatchRequestManifestTest {
    private static int checks;
    private static final String HEADER = "artifact\treceipt\n";
    @FunctionalInterface private interface Attempt { void run() throws Exception; }
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        checks++;
        System.out.println("PASS " + label);
    }
    private static void rejects(String code, Attempt action, String label) throws Exception {
        try { action.run(); }
        catch (IllegalArgumentException ex) { check(ex.getMessage().equals(code), label + " (" + ex.getMessage() + ")"); return; }
        throw new AssertionError("Expected rejection: " + label);
    }
    private static void write(Path manifest, String text) throws Exception {
        Files.writeString(manifest, text, StandardCharsets.UTF_8);
    }

    private static void rowPolicy(Path dir, Path root, Path manifest) throws Exception {
        Path outside = dir.resolve("outside.zip");
        Files.writeString(outside, "outside");
        Files.createSymbolicLink(root.resolve("link.zip"), outside);
        Path outerDir = Files.createDirectory(dir.resolve("outside-dir"));
        Files.createSymbolicLink(root.resolve("linked-dir"), outerDir);
        Files.createSymbolicLink(root.resolve("dangling"), dir.resolve("missing"));
        String good = "survey తెలుగు.zip\tmeta=receipt.txt";
        write(manifest, HEADER + good + "\n../outside.zip\tr\n/absolute\tr\n"
                + "one\nlink.zip\tr\nlinked-dir/x\tr\ndangling\tr\n"
                + "a//b\tr\na/./b\tr\na/../b\tr\nC:bad\tr\na\\b\tr\n"
                + "\tr\n\n" + good);
        var parsed = BatchRequestManifest.read(manifest, root);
        check(parsed.rows().size() == 15, "All physical rows retained");
        check(parsed.requests().size() == 2 && parsed.rejectedCount() == 13, "Rejected and accepted counts reconcile");
        var first = (Accepted) parsed.rows().get(0);
        check(first.line() == 2, "First data physical line 2");
        check(first.request().artifact().equals(root.toRealPath().resolve("survey తెలుగు.zip")), "Exact Unicode and spaces in relative path");
        check(first.request().receipt().equals(root.toRealPath().resolve("meta=receipt.txt")), "Equals sign retained");
        check(parsed.rows().get(14).line() == 16 && parsed.requests().get(0).equals(parsed.requests().get(1)), "Last duplicate retains position");
        var codes = parsed.rows().stream().filter(Rejected.class::isInstance).map(Rejected.class::cast)
                .map(Rejected::code).toList();
        check(codes.equals(List.of("REQUEST_PATH_POLICY", "REQUEST_PATH_POLICY", "REQUEST_ROW_COLUMNS",
                "REQUEST_PATH_SYMLINK", "REQUEST_PATH_SYMLINK", "REQUEST_PATH_SYMLINK",
                "REQUEST_PATH_POLICY", "REQUEST_PATH_POLICY", "REQUEST_PATH_POLICY", "REQUEST_PATH_POLICY",
                "REQUEST_PATH_POLICY", "REQUEST_PATH_POLICY", "REQUEST_ROW_COLUMNS")), "Exact path and structural diagnostic order");
        check(!Files.exists(root.resolve("survey తెలుగు.zip")), "Missing ordinary path retained for batch I/O classification");
        check(Files.readString(outside).equals("outside"), "Outside file not changed");
        try { parsed.rows().clear(); throw new AssertionError("Rows mutable"); }
        catch (UnsupportedOperationException ex) { check(true, "Parsed row list immutable"); }
        write(manifest, "artifact\treceipt\r\n" + good + "\r\n");
        check(BatchRequestManifest.read(manifest, root).requests().size() == 1, "CRLF supported");
        write(manifest, "artifact\treceipt");
        check(BatchRequestManifest.read(manifest, root).rows().isEmpty(), "Header only without final LF");
        write(manifest, HEADER);
        check(BatchRequestManifest.read(manifest, root).rows().isEmpty(), "Header only with final LF");
    }

    private static void bounds(Path root, Path manifest) throws Exception {
        write(manifest, "wrong\theader\n");
        rejects("REQUEST_MANIFEST_HEADER", () -> BatchRequestManifest.read(manifest, root), "Wrong header rejected");
        write(manifest, "\uFEFF" + HEADER);
        rejects("REQUEST_MANIFEST_HEADER", () -> BatchRequestManifest.read(manifest, root), "BOM rejected");
        Files.write(manifest, new byte[] {(byte)0xFF});
        rejects("REQUEST_MANIFEST_INVALID_UTF8", () -> BatchRequestManifest.read(manifest, root), "Invalid UTF-8 rejected");
        write(manifest, HEADER + "a\tb\n".repeat(BatchRequestManifest.MAX_ROWS));
        check(BatchRequestManifest.read(manifest, root).rows().size() == BatchRequestManifest.MAX_ROWS, "Exact row limit accepted");
        write(manifest, HEADER + "a\tb\n".repeat(BatchRequestManifest.MAX_ROWS + 1));
        rejects("REQUEST_MANIFEST_TOO_MANY_ROWS", () -> BatchRequestManifest.read(manifest, root), "Extra row rejected globally");
        write(manifest, HEADER + "x".repeat(BatchRequestManifest.MAX_BYTES - HEADER.length()));
        check(BatchRequestManifest.read(manifest, root).rows().size() == 1, "Exact byte bound accepted and invalid row diagnosed");
        Files.write(manifest, new byte[BatchRequestManifest.MAX_BYTES + 1]);
        rejects("REQUEST_MANIFEST_TOO_LARGE", () -> BatchRequestManifest.read(manifest, root), "Oversized document rejected before decoding");
        write(manifest, HEADER);
        rejects("REQUEST_ROOT_NOT_DIRECTORY", () -> BatchRequestManifest.read(manifest, manifest), "Root must be directory");
    }

    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("atsj-batch-manifest-");
        Path root = Files.createDirectory(dir.resolve("root"));
        Path manifest = dir.resolve("requests.tsv");
        try { rowPolicy(dir, root, manifest); bounds(root, manifest); }
        finally {
            try (var paths = Files.walk(dir)) {
                for (Path path : paths.sorted(Comparator.reverseOrder()).toList()) Files.delete(path);
            }
        }
        check(!Files.exists(dir), "Isolated test directory removed");
        System.out.println(checks + " checks passed");
    }
}
