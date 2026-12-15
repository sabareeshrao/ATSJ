package com.atsj.survey.service;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.StringReader;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;

public final class ManifestImportTest {
    private static int passed;
    private static final Path FIXTURES = Path.of("packaged/fixtures/manifest");

    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        System.out.println("PASS " + label);
        passed++;
    }

    private static void reject(String row, String code, boolean numericCause) throws SurveyInputException {
        try {
            ManifestRowParser.parse(row);
            throw new AssertionError("Expected " + code);
        } catch (SurveyInputException e) {
            check(code.equals(e.getCode()) && (!numericCause || e.getCause() instanceof NumberFormatException),
                    "parser rejects " + code);
        }
    }

    // Test-only reader: supplies two lines, then fails; owner can observe close().
    private static final class FailingReader extends BufferedReader {
        private int reads;
        private boolean closed;
        FailingReader() { super(new StringReader("")); }
        @Override public String readLine() throws IOException {
            reads++;
            if (reads == 1) return ManifestImporter.HEADER;
            if (reads == 2) return "SUR-LATE\t1\t0\t0\t0";
            throw new IOException("simulated read failure");
        }
        @Override public void close() throws IOException {
            super.close();
            closed = true;
        }
    }

    public static void main(String[] args) throws IOException, SurveyInputException {
        AcceptedSurvey parsed = ManifestRowParser.parse("SUR-EXACT \t 2 \t100\t0\t0");
        check("SUR-EXACT ".equals(parsed.getId()) && parsed.getCount() == 2, "ID preserved; numeric whitespace stripped");
        reject("SUR-TRAIL\t1\t10\t0\t", "INVALID_NUMERIC_FIELD", true);
        reject("SUR-X\t1\t10", "INVALID_COLUMN_COUNT", false);
        reject("SUR-X\t1\t10\t0\t0\textra", "INVALID_COLUMN_COUNT", false);
        reject("SUR-X\t2147483648\t0\t0\t0", "INVALID_NUMERIC_FIELD", true);
        reject("SUR-X\t1\t9223372036854775808\t0\t0", "INVALID_NUMERIC_FIELD", true);
        reject("\t1\t0\t0\t0", "INVALID_ID", false);
        reject("SUR-X\t0\t0\t0\t0", "INVALID_COUNT", false);
        reject("SUR-X\t1\t-1\t0\t0", "INVALID_BYTES", false);
        reject("SUR-X\t1\t0\tNaN\t0", "INVALID_LATITUDE", false);
        reject("SUR-X\t1\t0\t0\t181", "INVALID_LONGITUDE", false);

        SurveyStore store = new SurveyRegistry();
        ManifestImporter importer = new ManifestImporter(store);
        ManifestImportResult mixed = importer.importFile(FIXTURES.resolve("mixed.tsv"));
        check(mixed.getAttempted() == 11 && mixed.getAccepted() == 4 && mixed.getRejected() == 7, "mixed summary counts");
        List<ManifestRowOutcome> outcomes = mixed.getOutcomes();
        check(outcomes.get(0).getLineNumber() == 2 && outcomes.get(10).getLineNumber() == 12, "physical line numbers include header");
        check("DUPLICATE_ID".equals(outcomes.get(2).getCode()), "duplicate row rejected");
        check("INVALID_NUMERIC_FIELD".equals(outcomes.get(4).getCode()), "trailing field correctly classified");
        check("INVALID_COLUMN_COUNT".equals(outcomes.get(8).getCode()), "blank physical row rejected");
        check(store.size() == 4 && store.find("SUR-1602").getCount() == 10, "duplicate never overwrites accepted value");
        check("SUR-1602".equals(store.snapshot().get(0).getId()) &&
                "SUR-1601".equals(store.snapshot().get(1).getId()) &&
                "SUR-1603".equals(store.snapshot().get(2).getId()), "accepted records retain input order");
        check(store.find("SUR-తెలుగు").getCount() == 4, "UTF-8 ID decoded");
        check(new SurveyInventoryReport(store).totalImages() == 37L, "inventory includes accepted records only");
        try {
            outcomes.clear();
            throw new AssertionError("Expected immutable diagnostic list");
        } catch (UnsupportedOperationException expected) {
            check(mixed.getAttempted() == 11, "immutable outcome list");
        }
        ManifestImportResult again = importer.importFile(FIXTURES.resolve("mixed.tsv"));
        check(again.getAccepted() == 0 && again.getRejected() == 11 && store.size() == 4, "repeat import is insert-only");
        ManifestImportResult empty = importer.importFile(FIXTURES.resolve("header-only.tsv"));
        check(empty.getAttempted() == 0 && empty.getAccepted() == 0 && empty.getRejected() == 0, "header-only manifest");
        try {
            importer.importFile(FIXTURES.resolve("wrong-header.tsv"));
            throw new AssertionError("Expected invalid header");
        } catch (SurveyInputException e) {
            check("INVALID_MANIFEST_HEADER".equals(e.getCode()) && store.size() == 4, "bad header fails before writes");
        }
        try (BufferedReader reader = new BufferedReader(new StringReader(""))) {
            try {
                importer.importRows(reader);
                throw new AssertionError("Expected missing header");
            } catch (SurveyInputException e) {
                check("INVALID_MANIFEST_HEADER".equals(e.getCode()), "empty file must have header");
            }
        }
        try {
            importer.importFile(FIXTURES.resolve("missing.tsv"));
            throw new AssertionError("Expected missing file");
        } catch (NoSuchFileException e) {
            check(store.size() == 4, "missing file propagates IOException without writes");
        }
        Path malformed = Files.createTempFile("atsj-manifest-", ".tsv");
        try {
            Files.write(malformed, new byte[]{(byte) 0xC3, (byte) 0x28});
            try {
                importer.importFile(malformed);
                throw new AssertionError("Expected decoding failure");
            } catch (IOException e) {
                check(store.size() == 4, "invalid UTF-8 propagates file-level IOException");
            }
        } finally {
            Files.deleteIfExists(malformed);
        }
        try {
            importer.importFile(null);
            throw new AssertionError("Expected null path rejection");
        } catch (IllegalArgumentException e) {
            check("MISSING_MANIFEST_PATH".equals(e.getMessage()), "null path rejected");
        }
        try {
            new ManifestImporter(null);
            throw new AssertionError("Expected null store rejection");
        } catch (IllegalArgumentException e) {
            check("MISSING_SURVEY_STORE".equals(e.getMessage()), "null dependency rejected");
        }
        FailingReader failing = new FailingReader();
        try (FailingReader owner = failing) {
            try {
                importer.importRows(owner);
                throw new AssertionError("Expected read failure");
            } catch (IOException e) {
                check("simulated read failure".equals(e.getMessage()), "late read failure propagates");
                check(store.find("SUR-LATE") != null && store.size() == 5, "successful earlier write remains after I/O failure");
                check(!owner.closed, "borrowed reader not closed by importer");
            }
        }
        check(failing.closed, "try-with-resources owner closes reader after failure");
        System.out.println(passed + " checks passed");
    }
}
