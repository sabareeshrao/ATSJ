package com.atsj.survey.service;

import java.io.BufferedReader;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;

public final class ManifestImporter {
    static final String HEADER = "id\tcount\tbytes\tlatitude\tlongitude";
    private final SurveyStore store;

    public ManifestImporter(SurveyStore store) {
        if (store == null) throw new IllegalArgumentException("MISSING_SURVEY_STORE");
        this.store = store;
    }

    public ManifestImportResult importFile(Path path) throws IOException, SurveyInputException {
        if (path == null) throw new IllegalArgumentException("MISSING_MANIFEST_PATH");
        try (BufferedReader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8)) {
            return importRows(reader);
        }
    }

    // Borrowed reader: the caller owns closing it. Successful writes are not rolled back.
    ManifestImportResult importRows(BufferedReader reader) throws IOException, SurveyInputException {
        if (!HEADER.equals(reader.readLine())) throw new SurveyInputException("INVALID_MANIFEST_HEADER");
        List<ManifestRowOutcome> outcomes = new ArrayList<>();
        long lineNumber = 1;
        String row;
        while ((row = reader.readLine()) != null) {
            lineNumber++;
            outcomes.add(importRow(lineNumber, row));
        }
        return new ManifestImportResult(outcomes);
    }

    private ManifestRowOutcome importRow(long lineNumber, String row) {
        try {
            AcceptedSurvey survey = ManifestRowParser.parse(row);
            String code = store.register(survey) ? "ACCEPTED" : "DUPLICATE_ID";
            return new ManifestRowOutcome(lineNumber, code);
        } catch (SurveyInputException e) {
            return new ManifestRowOutcome(lineNumber, e.getCode());
        }
    }
}
