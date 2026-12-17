package com.atsj.survey.cli;

import java.nio.file.Path;
import java.util.ArrayList;
import com.atsj.survey.service.ArtifactReceiptBatch;
import com.atsj.survey.service.ArtifactReceiptService;

public final class ReceiptBatchDemo {
    private static String flags(ArtifactReceiptService.Verification result) {
        return " filenameMatch=" + result.filenameMatches()
                + " sizeMatch=" + result.sizeMatches()
                + " digestMatch=" + result.digestMatches();
    }

    private static String diagnostic(String value) {
        return value.replace("\\", "\\\\").replace("\r", "\\r").replace("\n", "\\n").replace("\t", "\\t");
    }

    public static void main(String[] args) {
        if (args.length % 2 != 0) throw new IllegalArgumentException("Provide alternating artifact and receipt paths");
        var requests = new ArrayList<ArtifactReceiptBatch.Request>();
        for (int i = 0; i < args.length; i += 2) {
            requests.add(new ArtifactReceiptBatch.Request(Path.of(args[i]), Path.of(args[i + 1])));
        }
        var report = ArtifactReceiptBatch.verify(requests);
        int index = 0;
        for (var outcome : report.outcomes()) {
            String detail = switch (outcome) {
                case ArtifactReceiptBatch.Matched matched -> flags(matched.verification());
                case ArtifactReceiptBatch.Mismatched mismatch -> flags(mismatch.verification());
                case ArtifactReceiptBatch.Failed failed -> " diagnostic=" + diagnostic(failed.diagnostic());
            };
            System.out.println("item=" + (++index) + " status=" + outcome.status() + detail);
        }
        var counts = report.counts();
        for (var status : ArtifactReceiptBatch.Status.values()) {
            System.out.println(status + "=" + counts.get(status));
        }
        System.out.println("total=" + report.outcomes().size());
        System.out.println("allMatched=" + report.allMatched());
        if (!report.allMatched()) System.exit(2);
    }
}
