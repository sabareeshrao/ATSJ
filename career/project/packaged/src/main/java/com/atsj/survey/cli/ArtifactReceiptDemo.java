package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.time.Clock;
import java.time.Instant;
import com.atsj.survey.domain.ArtifactReceipt;
import com.atsj.survey.service.ArtifactReceiptService;

public final class ArtifactReceiptDemo {
    public static void main(String[] args) throws IOException {
        if (args.length == 2 && args[0].equals("observe")) {
            var receipt = ArtifactReceiptService.observe(Path.of(args[1]), Clock.systemUTC());
            System.out.println("filename=" + receipt.filename());
            System.out.println("bytes=" + receipt.bytes());
            System.out.println("sha256=" + receipt.sha256());
            System.out.println("observedAt=" + receipt.observedAt());
            System.out.println("provenance=" + receipt.provenance());
            return;
        }
        if (args.length == 7 && args[0].equals("verify")) {
            var expected = new ArtifactReceipt(args[2], Long.parseLong(args[3]), args[4],
                    Instant.parse(args[5]), ArtifactReceipt.Provenance.valueOf(args[6]));
            var result = ArtifactReceiptService.verify(Path.of(args[1]), expected);
            System.out.println("actualFilename=" + result.actualFilename());
            System.out.println("actualBytes=" + result.actual().bytes());
            System.out.println("actualSha256=" + result.actual().sha256());
            System.out.println("filenameMatch=" + result.filenameMatches());
            System.out.println("sizeMatch=" + result.sizeMatches());
            System.out.println("digestMatch=" + result.digestMatches());
            System.out.println("match=" + result.matches());
            if (!result.matches()) System.exit(2);
            return;
        }
        throw new IllegalArgumentException("Usage: observe path | verify path filename bytes sha256 observedAt provenance");
    }
}
