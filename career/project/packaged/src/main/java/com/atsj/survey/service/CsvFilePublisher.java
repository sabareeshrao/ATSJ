package com.atsj.survey.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.nio.file.StandardOpenOption;
import java.util.Objects;

public final class CsvFilePublisher {
    public enum Mode { CREATE, REPLACE }

    private CsvFilePublisher() {}

    public static Path publish(Path destination, String csv, Mode mode) throws IOException {
        Objects.requireNonNull(destination, "destination");
        Objects.requireNonNull(csv, "csv");
        return publishStaged(destination, mode, staged -> Files.writeString(staged, csv,
                StandardCharsets.UTF_8, StandardOpenOption.WRITE, StandardOpenOption.TRUNCATE_EXISTING));
    }

    @FunctionalInterface
    interface StagingWriter {
        void write(Path staged) throws IOException;
    }

    static Path publishStaged(Path destination, Mode mode, StagingWriter content) throws IOException {
        Objects.requireNonNull(destination, "destination");
        Objects.requireNonNull(content, "content");
        Objects.requireNonNull(mode, "mode");
        Path target = destination.toAbsolutePath().normalize();
        Path parent = target.getParent();
        if (parent == null || target.getFileName() == null) {
            throw new IllegalArgumentException("OUTPUT_FILE_REQUIRED");
        }
        Path staged = Files.createTempFile(parent, ".atsj-export-", ".tmp");
        Throwable failure = null;
        try {
            content.write(staged);
            if (mode == Mode.CREATE) {
                Files.createLink(target, staged);
            } else {
                Files.move(staged, target, StandardCopyOption.ATOMIC_MOVE,
                        StandardCopyOption.REPLACE_EXISTING);
            }
            return target;
        } catch (IOException | RuntimeException | Error ex) {
            failure = ex;
            throw ex;
        } finally {
            try {
                Files.deleteIfExists(staged);
            } catch (IOException | RuntimeException cleanup) {
                if (failure != null) failure.addSuppressed(cleanup);
                else throw cleanup;
            }
        }
    }
}
