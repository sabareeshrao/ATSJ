package com.atsj.survey.service;

import com.atsj.survey.error.SurveyInputException;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.StringReader;
import java.nio.ByteBuffer;
import java.nio.charset.CodingErrorAction;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

/** Snapshot a small UTF-8 TSV manifest before any validation or publication. */
final class BoundedManifestReader {
    static final int MAX_BYTES = 65_536;
    static final int MAX_ROWS = 256;
    static final int MAX_LINE_CHARS = 512;

    static List<String> read(Path path) throws IOException, SurveyInputException {
        return readOwned(Files.newInputStream(Objects.requireNonNull(path, "MISSING_MANIFEST_PATH")));
    }

    // Takes ownership even on malformed input, oversize input or a read/close failure.
    static List<String> readOwned(InputStream input) throws IOException, SurveyInputException {
        final byte[] bytes;
        try (InputStream owned = input) {
            bytes = owned.readNBytes(MAX_BYTES + 1);
            if (bytes.length > MAX_BYTES) throw new SurveyInputException("MANIFEST_BYTE_LIMIT");
        }
        String content = StandardCharsets.UTF_8.newDecoder()
                .onMalformedInput(CodingErrorAction.REPORT)
                .onUnmappableCharacter(CodingErrorAction.REPORT)
                .decode(ByteBuffer.wrap(bytes)).toString();

        try (BufferedReader reader = new BufferedReader(new StringReader(content))) {
            if (!ManifestImporter.HEADER.equals(reader.readLine()))
                throw new SurveyInputException("INVALID_MANIFEST_HEADER");
            List<String> rows = new ArrayList<>();
            String row;
            while ((row = reader.readLine()) != null) {
                if (rows.size() == MAX_ROWS) throw new SurveyInputException("MANIFEST_ROW_LIMIT");
                if (row.length() > MAX_LINE_CHARS) throw new SurveyInputException("MANIFEST_LINE_LIMIT");
                rows.add(row);
            }
            return List.copyOf(rows);
        }
    }
}
