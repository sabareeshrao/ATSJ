package com.atsj.survey.service;

import java.io.IOException;
import java.io.Writer;
import java.nio.file.Path;
import java.util.Objects;

public final class ManifestValidationCsv {
    public static final String HEADER = "line,status,code,filenameMatch,sizeMatch,digestMatch";
    private ManifestValidationCsv() {}

    public static void write(ManifestValidationReport report, Writer out) throws IOException {
        Objects.requireNonNull(report, "report");
        Objects.requireNonNull(out, "out");
        out.write(HEADER + "\r\n");
        for (var row : report.rows()) {
            out.write(Integer.toString(row.line()));
            out.write(',');
            out.write(row.status().name());
            out.write(',');
            if (row.code() != ManifestValidationReport.Code.NONE) out.write(row.code().name());
            if (row.comparison().isPresent()) {
                var flags = row.comparison().get();
                out.write("," + flags.filenameMatch() + "," + flags.sizeMatch() + "," + flags.digestMatch());
            } else {
                out.write(",,,");
            }
            out.write("\r\n");
        }
    }

    public static Path publish(ManifestValidationReport report, Path destination) throws IOException {
        Objects.requireNonNull(report, "report");
        return StreamingCsvFilePublisher.publishContent(destination, CsvFilePublisher.Mode.CREATE,
                writer -> write(report, writer));
    }
}
