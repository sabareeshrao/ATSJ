package com.atsj.survey.service;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public final class ConditionalIntakeGapProbe {
    public static void main(String[] args) throws Exception {
        BatchSurveyStore store = new BatchSurveyStore();
        LocalSurveyBatchAdapter adapter = new LocalSurveyBatchAdapter(store);
        long expected = adapter.versionedSnapshot().version();
        Path path = Files.createTempFile("atsj-stale-import-", ".tsv");
        CountDownLatch parsing = new CountDownLatch(1), resume = new CountDownLatch(1);
        try (var caller = Executors.newSingleThreadExecutor()) {
            Files.writeString(path, ManifestImporter.HEADER + "\nSUR-INTAKE\t1\t100\t30\t-97\n");
            var intake = new ParallelManifestIntake(adapter, 1, row -> {
                parsing.countDown();
                try {
                    if (!resume.await(5, TimeUnit.SECONDS)) throw new AssertionError("resume timeout");
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    throw new AssertionError(e);
                }
                return ManifestRowParser.parse(row);
            });
            var pending = caller.submit(() -> intake.importFile(path));
            try {
                if (!parsing.await(5, TimeUnit.SECONDS)) throw new AssertionError("parser timeout");
                store.register(ManifestRowParser.parse("SUR-OTHER\t1\t100\t30\t-97"));
                System.out.println("Observed version=" + expected + "; competing commit version=" + adapter.versionedSnapshot().version());
            } finally { resume.countDown(); }
            System.out.println("Legacy intake outcome=" + pending.get(5, TimeUnit.SECONDS));
            System.out.println("Final version=" + adapter.versionedSnapshot().version() + "; IDs="
                    + store.snapshot().stream().map(x -> x.getId()).toList());
            if (store.find("SUR-INTAKE") != null)
                throw new AssertionError("STALE_INTAKE_PUBLISHED: no conditional import entry point");
        } finally { Files.deleteIfExists(path); }
    }
}
