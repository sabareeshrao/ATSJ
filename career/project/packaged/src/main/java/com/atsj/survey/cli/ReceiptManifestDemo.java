package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.service.ArtifactReceiptBatch;
import com.atsj.survey.service.ArtifactReceiptService;
import com.atsj.survey.service.BatchRequestManifest;

public final class ReceiptManifestDemo {
    private static String flags(ArtifactReceiptService.Verification result) {
        return " filenameMatch=" + result.filenameMatches()
                + " sizeMatch=" + result.sizeMatches()
                + " digestMatch=" + result.digestMatches();
    }
    private static String diagnostic(String value) {
        return value.replace("\\", "\\\\").replace("\r", "\\r").replace("\n", "\\n").replace("\t", "\\t");
    }

    public static void main(String[] args) throws IOException {
        if (args.length != 2) throw new IllegalArgumentException("Provide trusted root and request manifest");
        var parsed = BatchRequestManifest.read(Path.of(args[1]), Path.of(args[0]));
        var report = ArtifactReceiptBatch.verify(parsed.requests());
        var outcomes = report.outcomes().iterator();
        for (var row : parsed.rows()) {
            if (row instanceof BatchRequestManifest.Rejected rejected) {
                System.out.println("line=" + rejected.line() + " status=REJECTED code=" + rejected.code());
            } else {
                var outcome = outcomes.next();
                String detail = switch (outcome) {
                    case ArtifactReceiptBatch.Matched matched -> flags(matched.verification());
                    case ArtifactReceiptBatch.Mismatched mismatch -> flags(mismatch.verification());
                    case ArtifactReceiptBatch.Failed failed -> " diagnostic=" + diagnostic(failed.diagnostic());
                };
                System.out.println("line=" + row.line() + " status=" + outcome.status() + detail);
            }
        }
        boolean allMatched = parsed.rejectedCount() == 0 && report.allMatched();
        System.out.println("accepted=" + report.outcomes().size());
        System.out.println("rejected=" + parsed.rejectedCount());
        var counts = report.counts();
        for (var status : ArtifactReceiptBatch.Status.values()) {
            System.out.println(status + "=" + counts.get(status));
        }
        System.out.println("totalRows=" + parsed.rows().size());
        System.out.println("allMatched=" + allMatched);
        if (!allMatched) System.exit(2);
    }
}
