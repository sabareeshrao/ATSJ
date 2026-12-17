package com.atsj.survey.service;

import java.io.BufferedWriter;
import java.io.IOException;
import java.io.Writer;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.List;
import java.util.Objects;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;

public final class StreamingCsvFilePublisher {
    private StreamingCsvFilePublisher() {}

    @FunctionalInterface
    interface WriterAction {
        void write(Writer writer) throws IOException;
    }

    static Path publishContent(Path destination, CsvFilePublisher.Mode mode,
                               WriterAction content) throws IOException {
        Objects.requireNonNull(content, "content");
        return CsvFilePublisher.publishStaged(destination, mode, staged -> {
            try (BufferedWriter writer = Files.newBufferedWriter(staged,
                    StandardCharsets.UTF_8, StandardOpenOption.WRITE, StandardOpenOption.TRUNCATE_EXISTING)) {
                content.write(writer);
            }
        });
    }

    public static Path publish(Path destination, List<AcceptedSurvey> source,
                               Predicate<? super AcceptedSurvey> rule,
                               CsvFilePublisher.Mode mode) throws IOException {
        return publishContent(destination, mode, writer -> StreamingSurveyCsv.write(source, rule, writer));
    }
}
