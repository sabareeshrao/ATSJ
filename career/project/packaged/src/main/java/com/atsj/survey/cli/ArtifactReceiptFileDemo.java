package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Clock;
import com.atsj.survey.service.ArtifactReceiptCodec;
import com.atsj.survey.service.ArtifactReceiptService;
import com.atsj.survey.service.CsvFilePublisher;

public final class ArtifactReceiptFileDemo {
    public static void main(String[] args) throws IOException {
        if (args.length == 4 && args[0].equals("observe")) {
            Path artifact = Path.of(args[1]);
            Path destination = Path.of(args[2]);
            var mode = CsvFilePublisher.Mode.valueOf(args[3]);
            if (artifact.toAbsolutePath().normalize().equals(destination.toAbsolutePath().normalize())
                    || (Files.exists(destination) && Files.isSameFile(artifact, destination))) {
                throw new IllegalArgumentException("RECEIPT_DESTINATION_IS_ARTIFACT");
            }
            var receipt = ArtifactReceiptService.observe(artifact, Clock.systemUTC());
            var published = ArtifactReceiptCodec.publish(destination, receipt, mode);
            System.out.println("Receipt=" + published.getFileName() + "; bytes=" + Files.size(published));
            return;
        }
        if (args.length == 3 && args[0].equals("verify")) {
            var expected = ArtifactReceiptCodec.read(Path.of(args[2]));
            var result = ArtifactReceiptService.verify(Path.of(args[1]), expected);
            System.out.println("filenameMatch=" + result.filenameMatches());
            System.out.println("sizeMatch=" + result.sizeMatches());
            System.out.println("digestMatch=" + result.digestMatches());
            System.out.println("match=" + result.matches());
            if (!result.matches()) System.exit(2);
            return;
        }
        throw new IllegalArgumentException("Usage: observe artifact receipt CREATE|REPLACE | verify artifact receipt");
    }
}
