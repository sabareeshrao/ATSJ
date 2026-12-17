package com.atsj.survey.service;

import java.io.BufferedOutputStream;
import java.io.BufferedWriter;
import java.io.IOException;
import java.io.OutputStream;
import java.io.OutputStreamWriter;
import java.io.Writer;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.List;
import java.util.Objects;
import java.util.function.Predicate;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;
import com.atsj.survey.domain.AcceptedSurvey;

public final class ZipCsvPublisher {
    public static final String ENTRY_NAME = "inventory.csv";

    private ZipCsvPublisher() {}

    @FunctionalInterface
    interface WriterAction {
        void write(Writer writer) throws IOException;
    }

    // The encoder owns this adapter, not the underlying ZIP stream.
    private static final class NonClosingOutput extends OutputStream {
        private final OutputStream target;

        NonClosingOutput(OutputStream target) { this.target = target; }
        @Override public void write(int value) throws IOException { target.write(value); }
        @Override public void write(byte[] bytes, int off, int len) throws IOException {
            target.write(bytes, off, len);
        }
        @Override public void flush() throws IOException { target.flush(); }
        @Override public void close() throws IOException { flush(); }
    }

    static Path publishContent(Path destination, CsvFilePublisher.Mode mode,
                               WriterAction content) throws IOException {
        Objects.requireNonNull(content, "content");
        return CsvFilePublisher.publishStaged(destination, mode, staged -> {
            try (OutputStream file = Files.newOutputStream(staged,
                         StandardOpenOption.WRITE, StandardOpenOption.TRUNCATE_EXISTING);
                 BufferedOutputStream buffered = new BufferedOutputStream(file);
                 ZipOutputStream zip = new ZipOutputStream(buffered, StandardCharsets.UTF_8)) {
                ZipEntry entry = new ZipEntry(ENTRY_NAME);
                zip.putNextEntry(entry);
                try (BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(
                        new NonClosingOutput(zip), StandardCharsets.UTF_8.newEncoder()))) {
                    content.write(writer);
                }
                zip.closeEntry();
                zip.finish();
            }
        });
    }

    public static Path publish(Path destination, List<AcceptedSurvey> source,
                               Predicate<? super AcceptedSurvey> rule,
                               CsvFilePublisher.Mode mode) throws IOException {
        return publishContent(destination, mode, writer -> StreamingSurveyCsv.write(source, rule, writer));
    }
}
