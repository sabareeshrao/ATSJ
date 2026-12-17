package com.atsj.survey.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public final class FalseRejectionProbe {
    public static void main(String[] args) throws Exception {
        BatchSurveyStore store = new BatchSurveyStore();
        LocalSurveyBatchAdapter adapter = new LocalSurveyBatchAdapter(store);
        SurveyBatchWritePort unreliable = changes -> {
            var applied = adapter.submit(changes);
            System.out.println("Actual adapter result before lost acknowledgement: " + applied);
            throw new SurveyBatchWritePort.WriteFailure("ACK_LOST", new IOException("reply unavailable"));
        };
        Path path = Files.createTempFile("atsj-ack-", ".tsv");
        try {
            Files.writeString(path, ManifestImporter.HEADER + "\nSUR-ACK\t1\t100\t30\t-97\n");
            // Deliberately incorrect consumer: an exception does not establish rollback.
            int reportedCommitted;
            try {
                new ParallelManifestIntake(unreliable, 1).importFile(path);
                throw new AssertionError("missing injected write failure");
            } catch (SurveyBatchWritePort.WriteFailure failure) {
                System.out.println("Unsafe consumer caught " + failure.getMessage() + "; reports rejection");
                reportedCommitted = 0;
            }
            System.out.println("Reported committed=" + reportedCommitted + "; actual registry size=" + store.size());
            if (reportedCommitted != store.size())
                throw new AssertionError("FALSE_REJECTION: missing acknowledgement is not proof of rollback");
        } finally { Files.deleteIfExists(path); }
    }
}
